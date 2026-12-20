import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { CookieService } from 'ngx-cookie-service';
import { Router } from '@angular/router';

@Injectable()
export class AuthService {
    private authCookieName = 'iio78';
    private readonly authCacheTtlMs = 10000;
    private inFlightAuthCheck: Promise<boolean> | null = null;
    private lastAuthorizedAt = 0;
    private authCacheEpoch = 0;

    constructor(
        private http: HttpClient,
        private cookieService: CookieService,
        private router: Router
    ) { }

    public hasAuthCookie() {
        return this.cookieService.check('iio78');
    }

    public async getToken(userName: string): Promise<string> {
        const resp = await this.http.get(`/users/authToken?username=${userName}`, { observe: 'response' }).toPromise();
        return resp.headers.get('pubKey');
    }

    public doAuth(userName: string, password: string, isLDAP: boolean): Promise<HttpResponse<object>> {
        this.clearAuthCache();
        const auth = btoa(`${userName}:${password}`);
        return this.http.get('/users/auth', { observe: 'response', params: { auth, ldap: isLDAP.toString() } }).toPromise();
    }

    public async redirectToLogin(returnUrl?: string) {
        const queryParams = returnUrl ? { returnUrl } : {};
        if (!(await this.router.navigate(['/'], { queryParams }))) {
            await this.router.navigate(['/'], { queryParams });
        }
    }

    public async handleIsLogged(): Promise<boolean> {
        const isLogged = await this.isAuthorized();
        if (!isLogged) {
            this.cookieService.delete(this.authCookieName);
        }
        return isLogged;
    }

    public logOut() {
        this.clearAuthCache();
        localStorage.clear();
        this.cookieService.delete(this.authCookieName, '/');
    }

    private clearAuthCache() {
        this.authCacheEpoch++;
        this.lastAuthorizedAt = 0;
        this.inFlightAuthCheck = null;
    }

    private isAuthorized(): Promise<boolean> {
        if (!this.hasAuthCookie()) {
            this.clearAuthCache();
            return Promise.resolve(false);
        }

        if (this.lastAuthorizedAt > 0
            && Date.now() - this.lastAuthorizedAt < this.authCacheTtlMs
            && !!localStorage.currentUser) {
            return Promise.resolve(true);
        }

        if (this.inFlightAuthCheck) {
            return this.inFlightAuthCheck;
        }

        const epoch = this.authCacheEpoch;
        const request = this.http.get('/users/isAuthorized', { observe: 'response' }).toPromise()
            .then(resp => {
                if (this.authCacheEpoch !== epoch) {
                    return false;
                }
                localStorage.teamMember = resp.headers.get('accountMember') === 'true';
                localStorage.currentUser = JSON.stringify(resp.body);
                this.lastAuthorizedAt = Date.now();
                return true;
            })
            .catch(() => false)
            .then(result => {
                if (this.inFlightAuthCheck === request) {
                    this.inFlightAuthCheck = null;
                }
                return result;
            });

        this.inFlightAuthCheck = request;
        return request;
    }
}

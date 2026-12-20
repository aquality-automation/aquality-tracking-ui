import { TestBed, inject } from '@angular/core/testing';
import { AuthService } from './auth.service';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { CookieService } from 'ngx-cookie-service';
import { Router } from '@angular/router';

describe('Service: Auth', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockCookieService: jasmine.SpyObj<CookieService>;

  beforeEach(() => {
    mockCookieService = jasmine.createSpyObj('CookieService', ['check', 'delete']);
    mockRouter = jasmine.createSpyObj('Router', ['navigate']);

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        AuthService,
        { provide: CookieService, useValue: mockCookieService },
        { provide: Router, useValue: mockRouter }
      ]
    });

    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', inject([AuthService], (service: AuthService) => {
    expect(service).toBeTruthy();
  }));

  it('should return true if auth cookie exists', () => {
    mockCookieService.check.and.returnValue(true);
    expect(service.hasAuthCookie()).toBe(true);
  });

  it('should return false if auth cookie does not exist', () => {
    mockCookieService.check.and.returnValue(false);
    expect(service.hasAuthCookie()).toBe(false);
  });

  it('should call redirectToLogin', async () => {
    mockRouter.navigate.and.returnValue(Promise.resolve(true));
    
    await service.redirectToLogin();

    expect(mockRouter.navigate).toHaveBeenCalledWith(['/'], { queryParams: {} });
  });

  it('should pass returnUrl to redirectToLogin', async () => {
    mockRouter.navigate.and.returnValue(Promise.resolve(true));

    await service.redirectToLogin('/projects');

    expect(mockRouter.navigate).toHaveBeenCalledWith(['/'], { queryParams: { returnUrl: '/projects' } });
  });

  it('should log out the user', () => {
    service.logOut();
    expect(localStorage.length).toBe(0);
    expect(mockCookieService.delete).toHaveBeenCalledWith('iio78', '/');
  });

  it('should deduplicate concurrent isAuthorized calls and cache true result', async () => {
    mockCookieService.check.and.returnValue(true);

    const p1 = service.handleIsLogged();
    const p2 = service.handleIsLogged();

    const req = httpMock.expectOne('/users/isAuthorized');
    req.flush({ id: 1 }, { headers: { accountMember: 'true' } });

    expect(await p1).toBe(true);
    expect(await p2).toBe(true);
    expect(await service.handleIsLogged()).toBe(true);
  });

  it('should clear isAuthorized cache on logOut', async () => {
    mockCookieService.check.and.returnValue(true);

    const first = service.handleIsLogged();
    httpMock.expectOne('/users/isAuthorized').flush({ id: 1 });
    expect(await first).toBe(true);

    service.logOut();

    const second = service.handleIsLogged();
    httpMock.expectOne('/users/isAuthorized').flush({ id: 2 });
    expect(await second).toBe(true);
  });
});

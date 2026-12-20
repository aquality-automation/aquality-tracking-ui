import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { GlobalDataService } from '../../globaldata.service';
import { finalize } from 'rxjs/operators';
import { Observable } from 'rxjs/internal/Observable';

@Injectable()
export class LoaderInterceptorService implements HttpInterceptor {
  private readonly showDelayMs = 500;
  private readonly hideDelayMs = 200;
  private hideTimeout: ReturnType<typeof setTimeout> | null = null;
  private activeRequests = 0;
  private isLoaderVisible = false;

  constructor(
    protected globaldata: GlobalDataService
  ) { }

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    let delayExpired = false;
    this.activeRequests++;
    this.cancelHide();

    const timeout = setTimeout(() => {
      delayExpired = true;
      this.turnOnModal();
    }, this.showDelayMs);

    return next.handle(req).pipe(
      finalize(() => {
        clearTimeout(timeout);
        if (this.activeRequests > 0) {
          this.activeRequests--;
        }
        if (delayExpired) {
          this.turnOffModal();
        } else if (this.isLoaderVisible && this.activeRequests === 0 && this.globaldata.requestQuery === 0) {
          this.scheduleHide();
        }
      }));
  }

  private turnOnModal() {
    this.cancelHide();
    this.globaldata.requestQuery++;
    this.isLoaderVisible = true;
    this.globaldata.setLoaderVisibility(true);
  }

  private turnOffModal() {
    if (this.globaldata.requestQuery > 0) {
      this.globaldata.requestQuery--;
    }
    if (this.isLoaderVisible && this.globaldata.requestQuery === 0 && this.activeRequests === 0) {
      this.scheduleHide();
    }
  }

  private scheduleHide() {
    if (!this.hideTimeout) {
      this.hideTimeout = setTimeout(() => {
        this.hideTimeout = null;
        if (this.globaldata.requestQuery === 0 && this.activeRequests === 0) {
          this.isLoaderVisible = false;
          this.globaldata.setLoaderVisibility(false);
        }
      }, this.hideDelayMs);
    }
  }

  private cancelHide() {
    if (this.hideTimeout) {
      clearTimeout(this.hideTimeout);
      this.hideTimeout = null;
    }
  }
}

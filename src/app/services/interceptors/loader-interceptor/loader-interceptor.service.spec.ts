import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { LoaderInterceptorService } from './loader-interceptor.service';
import { GlobalDataService } from '../../globaldata.service';
import { HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable, Subject } from 'rxjs';

describe('Service: LoaderInterceptor', () => {
  let service: LoaderInterceptorService;
  let mockGlobalDataService: jasmine.SpyObj<GlobalDataService>;

  beforeEach(() => {
    mockGlobalDataService = jasmine.createSpyObj('GlobalDataService', ['setLoaderVisibility']);
    mockGlobalDataService.requestQuery = 0;

    TestBed.configureTestingModule({
      providers: [
        LoaderInterceptorService,
        { provide: GlobalDataService, useValue: mockGlobalDataService },
      ],
    });

    service = TestBed.inject(LoaderInterceptorService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should turn on loader after 500ms if request takes long', fakeAsync(() => {
    const req = new HttpRequest('GET', '/test');
    const next: HttpHandler = {
      handle: () => new Observable<HttpEvent<any>>()
    };

    service.intercept(req, next).subscribe();

    tick(500);

    expect(mockGlobalDataService.setLoaderVisibility).toHaveBeenCalledWith(true);
  }));

  it('should debounce hiding loader by 200ms after request finishes', fakeAsync(() => {
    const req = new HttpRequest('GET', '/test');
    const subject = new Subject<HttpEvent<any>>();
    const next: HttpHandler = {
      handle: () => subject.asObservable()
    };

    service.intercept(req, next).subscribe();
    tick(500);
    expect(mockGlobalDataService.setLoaderVisibility).toHaveBeenCalledWith(true);

    subject.complete();
    tick(199);
    expect(mockGlobalDataService.setLoaderVisibility).not.toHaveBeenCalledWith(false);

    tick(1);
    expect(mockGlobalDataService.setLoaderVisibility).toHaveBeenCalledWith(false);
  }));

  it('should keep loader visible while another request is in flight', fakeAsync(() => {
    const req1 = new HttpRequest('GET', '/first');
    const req2 = new HttpRequest('GET', '/second');
    const subject1 = new Subject<HttpEvent<any>>();
    const subject2 = new Subject<HttpEvent<any>>();

    service.intercept(req1, { handle: () => subject1.asObservable() }).subscribe();
    tick(500);
    expect(mockGlobalDataService.setLoaderVisibility).toHaveBeenCalledWith(true);

    service.intercept(req2, { handle: () => subject2.asObservable() }).subscribe();
    subject1.complete();
    tick(300);
    expect(mockGlobalDataService.setLoaderVisibility).not.toHaveBeenCalledWith(false);

    subject2.complete();
    tick(200);
    expect(mockGlobalDataService.setLoaderVisibility).toHaveBeenCalledWith(false);
  }));
});

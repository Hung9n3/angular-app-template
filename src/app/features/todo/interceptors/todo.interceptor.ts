import { Inject, Injectable } from "@angular/core";
import { HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from "@angular/common/http";
import { catchError, Observable, throwError } from "rxjs";
import { BASE_API_URL } from "../../../core/environment.token";
import { isDomain } from "../../../core/interceptor.util";

@Injectable()
export class TodoHttpInterceptor implements HttpInterceptor {
  constructor(
    @Inject(BASE_API_URL) private _baseUrl: string
) {}
  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    console.log('TodoHttpInterceptor worked')
    const url = this.isFullyUrl(request.url) ? request.url : this.getUrl(request.url);
    return next.handle(request.clone({
      url: url,
      headers: request.headers,
      body: request.body
    })).pipe(catchError((response: HttpErrorResponse) => {
      if(isDomain('todo', this._baseUrl, url)) {
        console.log('todo api failed')
      }
      return throwError(() => response);
    }));
  }

  private isFullyUrl(url: string): boolean {
    return url.includes("https://") || url.includes("http://")
  }

  private getUrl(url: string): string {
    return `${this._baseUrl}/${url}`
  }
}
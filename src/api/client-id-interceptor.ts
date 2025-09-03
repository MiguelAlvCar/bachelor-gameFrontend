import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler } from '@angular/common/http';
import { ClientIdService } from 'services/client-id.service';

@Injectable()
export class ClientIdInterceptor implements HttpInterceptor {
  constructor(private clientIdService: ClientIdService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler) {
    const clientId = this.clientIdService.getClientId();
    const cloned = req.clone({
      setHeaders: { 'X-Client-ID': clientId }
    });
    return next.handle(cloned);
  }
}

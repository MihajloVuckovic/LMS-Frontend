import { Injectable } from '@angular/core';
import {jwtDecode} from "jwt-decode";
@Injectable({
  providedIn: 'root'
})
export class JwtServiceService {
  decodeToken(token: string): any {
    return jwtDecode(token);
  }

  getRolesFromToken(token: string): string {
    const decodedToken = this.decodeToken(token);
    return decodedToken?.authorities?.map((authority: { authority: string }) => authority.authority) || '';
  }
  getUserIdFromToken(token: string): string {
    const decodedToken = this.decodeToken(token);
    return decodedToken?.id || null;
  }
}

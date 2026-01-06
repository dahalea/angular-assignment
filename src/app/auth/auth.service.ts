import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private API = 'https://dummyjson.com/auth';

  constructor(private http: HttpClient) {}

 login(data: any) {
  return this.http.post(
    'https://dummyjson.com/auth/login',
    {
      username: data.username,
      password: data.password
    },
    {
      headers: {
        'Content-Type': 'application/json'
      }
    }
  );
}


  saveToken(token: string) {
    localStorage.setItem('token', token);
  }

  getToken() {
    return localStorage.getItem('token');
  }

  logout() {
    localStorage.clear();
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}

import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router
  ) {}

  loginForm = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });

errorMsg: string = '';

submit() {
  if (this.loginForm.invalid) return;

  this.auth.login(this.loginForm.value).subscribe({
    next: (res: any) => {
      console.log('LOGIN RESPONSE:', res);

      if (res?.accessToken) {
        this.auth.saveToken(res.accessToken);
        this.router.navigate(['/profile']);
      } else {
        alert('Access token not received');
      }
    },
    error: () => {
      alert('Invalid username or password');
    }
  });
}



}

import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent {
 users: any[] = [];
  filtered: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get<any>('https://dummyjson.com/users')
      .subscribe(res => {
        this.users = res.users;
        this.filtered = res.users;
      });
  }

  search(value: string) {
    value = value.toLowerCase();
    this.filtered = this.users.filter(u =>
      u.firstName.toLowerCase().includes(value) ||
      u.lastName.toLowerCase().includes(value)
    );
  }

}

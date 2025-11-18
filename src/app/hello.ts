import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class HelloService {
  
  private helloUrl = 'http://localhost:8080/hello';

  constructor(private http: HttpClient) {}  

  getMessage(): Observable<string> {
    return this.http.get(this.helloUrl, { responseType: 'text' });
  }


}

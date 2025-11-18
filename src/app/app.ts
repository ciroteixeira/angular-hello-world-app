import { Component, signal, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HelloService } from './hello';

@Component({
  selector: 'app-root',
  //imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  message: string = '';

  constructor(private helloService: HelloService) {}

  ngOnInit(): void {
    this.helloService.getMessage().subscribe({
      next: (data) => this.message = data,
      error: (err) => console.error(err)
    });
  }

  protected readonly title = signal('hello-world');
}

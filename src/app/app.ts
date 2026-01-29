import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {httpResource} from '@angular/common/http';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-ssr-state');
  protected readonly weather = httpResource.arrayBuffer(() => ({
    url: '/api/weather',
    //transferCache: false //Fixes [Object object] but causes 2 requests - 1 server-side, 1 client-side
  }), {
    parse: (response) => {
      const decoder = new TextDecoder();
      const message = decoder.decode(response);

      console.log('Array buffer content: ', message);
      console.log('Array buffer length: ', message.length);
      return message;
    }
  });

  protected reloadData() {
    this.weather.reload();
  }
}

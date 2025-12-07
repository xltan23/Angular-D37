import { Component, signal } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';
import { WebcamComponent,WebcamImage } from 'ngx-webcam';
import { Subject } from 'rxjs';
import { CameraService } from './camera.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // protected readonly title = signal('camera-app');
}

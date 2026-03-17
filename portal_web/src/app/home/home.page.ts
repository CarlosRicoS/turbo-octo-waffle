import { Component } from '@angular/core';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  photoDataUrl: string | null = null;

  constructor() {}

  async openCamera(): Promise<void> {
    try {
      const photo = await Camera.getPhoto({
        quality: 80,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera,
      });

      this.photoDataUrl = photo.dataUrl ?? null;
    } catch (error) {
      // User canceled or permission denied; keep the UI unchanged.
      return;
    }
  }

}

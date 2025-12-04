import { CommonModule } from '@angular/common';
import {
  Component,
  ElementRef,
  ViewChild,
  AfterViewInit,
  OnDestroy,
} from '@angular/core';

@Component({
  selector: 'app-novedades',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './novedades.component.html',
  styleUrls: ['./novedades.component.css'],
})
export class NovedadesComponent implements AfterViewInit, OnDestroy {
  novedades = [
    {
      title: 'Chevrolet Camaro ZL1',
      description: 'Un muscle car que combina potencia y diseño agresivo.',
      image:
        'https://tse3.mm.bing.net/th/id/OIP.xPYwJVQmOvG5YMcdKrTVfgHaE6?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3',
    },
    {
      title: 'BMW M4 2025',
      description: 'Deportivo de lujo con prestaciones de alto nivel.',
      image:
        'https://images.dealer.com/ddc/vehicles/2025/BMW/M4/Coupe/trim_Base_6646ba/perspective/side-left/2025_76.png',
    },
    {
      title: 'Audi RS e-tron GT',
      description: 'Eléctrico, elegante y extremadamente rápido.',
      image:
        'https://images.dealer.com/ddc/vehicles/2023/Audi/RS%20e-tron%20GT/Sedan/perspective/front-left/2023_24.png',
    },
    {
      title: 'Porsche 911 Turbo S',
      description: 'Icónico, potente y preparado para la pista.',
      image:
        'https://file.kelleybluebookimages.com/kbb/base/evox/CP/15341/2021-Porsche-911-front_15341_032_2400x1800_0Q.png',
    },
    
  ];

  extendedNovedades = [...this.novedades, ...this.novedades];

  @ViewChild('carousel', { static: false }) carousel!: ElementRef<HTMLDivElement>;

  private animationId: number | null = null;
  private scrollSpeed = 0.7;
  private isPaused = false;

  ngAfterViewInit() {
    setTimeout(() => {
      this.setInitialScroll();
      this.startAutoScroll();
    });
  }

  ngOnDestroy() {
    this.stopAutoScroll();
  }

  private setInitialScroll() {
    if (!this.carousel) return;
    const container = this.carousel.nativeElement;
    container.scrollLeft = container.scrollWidth / 2;
  }

  scrollLeft() {
    if (!this.carousel) return;
    const container = this.carousel.nativeElement;

    // Scroll manual hacia atrás con smooth
    container.scrollBy({ left: -300, behavior: 'smooth' });

    // Ajuste para scroll infinito (con delay para esperar al scroll smooth)
    setTimeout(() => {
      if (container.scrollLeft <= container.scrollWidth * 0.25) {
        container.scrollLeft += container.scrollWidth / 2;
      }
    }, 500);
  }

  scrollRight() {
    if (!this.carousel) return;
    const container = this.carousel.nativeElement;

    container.scrollBy({ left: 300, behavior: 'smooth' });

    setTimeout(() => {
      if (container.scrollLeft >= container.scrollWidth * 0.75) {
        container.scrollLeft -= container.scrollWidth / 2;
      }
    }, 500);
  }

  private startAutoScroll() {
    const step = () => {
      if (!this.isPaused && this.carousel) {
        const container = this.carousel.nativeElement;
        container.scrollLeft += this.scrollSpeed;

        if (container.scrollLeft >= container.scrollWidth * 0.75) {
          container.scrollLeft -= container.scrollWidth / 2;
        }
        if (container.scrollLeft <= container.scrollWidth * 0.25) {
          container.scrollLeft += container.scrollWidth / 2;
        }
      }
      this.animationId = requestAnimationFrame(step);
    };
    this.animationId = requestAnimationFrame(step);
  }

  private stopAutoScroll() {
    if (this.animationId !== null) {
      cancelAnimationFrame(this.animationId);
    }
  }

  pauseScroll() {
    this.isPaused = true;
  }

  resumeScroll() {
    this.isPaused = false;
  }
}


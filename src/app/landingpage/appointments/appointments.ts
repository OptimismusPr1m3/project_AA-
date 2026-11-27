import { Component, ChangeDetectionStrategy } from '@angular/core';
import { gsap } from 'gsap/gsap-core';
import { isPlatformBrowser } from '@angular/common';
import { Inject, PLATFORM_ID } from '@angular/core';
interface Appointment {
  day: string;
  month: string;
  year: string;
  datetime: string;
  time: string;
  title: string;
  location: string;
  type: 'Konzert' | 'Gottesdienst' | 'Sonstiges';
}

@Component({
  selector: 'app-appointments',
  templateUrl: './appointments.html',
  styleUrl: './appointments.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Appointments {
  private readonly isBrowser: boolean;
  readonly appointments: Appointment[] = [
    {
      day: '05',
      month: 'Dez',
      year: '2026',
      datetime: '2026-12-05',
      time: '11:00',
      title: 'Nikolausmarkt-Konzert',
      location: 'Gutshaus von Bismarck Braunsroda',
      type: 'Konzert',
    },
    {
      day: '19',
      month: 'Dez',
      year: '2026',
      datetime: '2026-12-19',
      time: '17:00',
      title: 'Weihnachtskonzert',
      location: 'Kirche St. Pankratius Bendeleben',
      type: 'Konzert',
    },
    // {
    //   day: '14',
    //   month: 'Sep',
    //   year: '2026',
    //   datetime: '2026-09-14',
    //   time: '19:00',
    //   title: 'Herbstkonzert',
    //   location: 'Kulturzentrum Mitte',
    //   type: 'Konzert',
    // },
  ];

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;
    if (this.appointments.length > 0) {
      this.initScrollAnimations();
    }
    
  }

  // ── Scroll Animationen für Sections ──
  private initScrollAnimations(): void {
    gsap.from('.appointments-header', {
      scrollTrigger: {
        trigger: '.appointments-inner',
        start: 'top 80%',
        toggleActions: 'play reverse play reverse',
      },
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: 'power3.out',
    });

    gsap.from('.apt-card', {
      scrollTrigger: {
        trigger: '.appointments-list',
        start: 'top 80%',
        toggleActions: 'play reverse play reverse',
      },
      opacity: 0,
      y: 40,
      duration: 0.7,
      ease: 'power3.out',
      stagger: 0.12,
    });
  }

}

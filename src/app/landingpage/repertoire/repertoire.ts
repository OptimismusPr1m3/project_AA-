import { gsap } from 'gsap/gsap-core';
import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

interface RepertoireCategory {
  name: string;
  description: string;
  examples: string[];
}

@Component({
  selector: 'app-repertoire',
  imports: [CommonModule],
  templateUrl: './repertoire.html',
  styleUrl: './repertoire.scss',
})
export class Repertoire {
  private readonly isBrowser: boolean;
  readonly categories: RepertoireCategory[] = [
    {
      name: 'Barock & Klassik',
      description:
        'Zeitlose Klassiker, die einfach zu Blechbläsern gehören – von Bachs Air und Pachelbels Canon bis zu Händels Feuerwerksmusik und Mendelssohns Hochzeitsmarsch.',
      examples: [
        'Air (J. S. Bach)',
        'Canon (Pachelbel)',
        'Feuerwerksmusik (Händel)',
        'Hochzeitsmarsch (Mendelssohn)',
      ],
    },
    {
      name: 'Geistliche Musik & Choräle',
      description:
        'Unsere Wurzeln liegen in der Kirchenmusik. Ob Lobe den Herren, Nun danket alle Gott oder ruhige Sätze für Gottesdienste – hier fühlen wir uns zu Hause.',
      examples: [
        'Lobe den Herren',
        'Nun danket alle Gott',
        'Herr, deine Liebe',
        'Look at the World',
      ],
    },
    {
      name: 'Advent & Weihnachten',
      description:
        'Die wohl intensivste Zeit für uns: festliche und besinnliche Klänge von Stille Nacht und Tochter Zion bis Have Yourself a Merry Little Christmas.',
      examples: [
        'Stille Nacht',
        'Tochter Zion',
        'Es ist ein Ros entsprungen',
        'Have Yourself a Merry Little Christmas',
      ],
    },
    {
      name: 'Film & Musical',
      description:
        'Bekannte Melodien für großes Kopfkino - von großen Filmthemen und Musical-Klassikern bis zu echten Ohrwürmern, neu arrangiert für Blechbläser.',
      examples: [],
    },
    {
      name: 'Pop, Swing & Jazz',
      description:
        'Wenn es etwas lockerer werden darf: vom Beatles-Medley und ABBA über What a Wonderful World bis zu Happy und swingenden Arrangements.',
      examples: ['Beatles-Medley', 'Thank You for the Music', 'What a Wonderful World', 'Happy'],
    },
    {
      name: 'Volkslieder & Eigene Sätze',
      description:
        'Bodenständig und persönlich - vertraute Melodien wie Greensleeves oder Kein schöner Land, ergänzt um eigene Arrangements aus unseren eigenen Reihen.',
      examples: ['Greensleeves', 'Kein schöner Land', 'Im tiefen Keller', 'Eigene Bearbeitungen'],
    },
  ];

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  titlesMoves: string = 'back';
  genreCards: string = 'circ.in';

  private initScrollanimations(): void {
    gsap.from('.repertoire-inner .section-label', {
      scrollTrigger: {
        trigger: '.repertoire-inner .section-label',
        start: 'top 80%',
        toggleActions: 'play reverse play reverse',
      },
      opacity: 0,
      x: -40,
      duration: 1.4,
      ease: this.titlesMoves,
    });
    gsap.from('.repertoire-inner .section-title', {
      scrollTrigger: {
        trigger: '.repertoire-inner .section-label',
        start: 'top 75%',
        toggleActions: 'play reverse play reverse',
      },
      opacity: 0,
      x: -40,
      duration: 0.8,
      ease: this.titlesMoves,
    });

    gsap.fromTo(
      '.rep-grid .rep-item:nth-child(-n+3)',
      { opacity: 0, y: -60 },
      {
        scrollTrigger: {
          trigger: '.rep-grid .rep-item:nth-child(1)',
          start: 'top 80%',
          toggleActions: 'play reverse play reverse',
        },
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.4,
      },
    );

    gsap.fromTo(
      '.rep-grid .rep-item:nth-child(n+4)',
      { opacity: 0, y: 60 },
      {
        scrollTrigger: {
          trigger: '.rep-grid .rep-item:nth-child(4)',
          start: 'top 85%',
          toggleActions: 'play reverse play reverse',
        },
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.4,
      },
    );
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;
    setTimeout(() => {
      //console.log('rep-items found:', document.querySelectorAll('.rep-grid .rep-item').length);
      this.initScrollanimations();
    }, 200);
  }
}

import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface ValueItem {
  title: string;
  description: string;
}

@Component({
  selector: 'app-about-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './about-page.component.html',
})
export class AboutPageComponent {
  readonly crumb = 'conerolab / about';
  readonly title = 'Il reparto tecnologico che la tua azienda non ha';

  readonly paragraphs: readonly string[] = [
    'Conero Lab nasce ad Ancona per affiancare negozi, studi, ristoranti e piccole imprese che vogliono siti veloci, automazioni concrete e hardware affidabile senza dover gestire fornitori scollegati.',
    'Lavoriamo con un approccio diretto: prima capiamo il collo di bottiglia operativo, poi scegliamo la soluzione più semplice — che sia un e-commerce, un assistente AI o una postazione configurata.',
  ];

  readonly founder = {
    initials: 'AK',
    name: 'Ahmad Kassar', // confermato dal blocco Condizioni di vendita in chat
    role: 'Founder — Conero Lab (ruolo da confermare)',
    imageUrl: '', // opzionale: valorizza per mostrare la foto
  };

  readonly values: readonly ValueItem[] = [
    {
      title: 'Concretezza',
      description:
        'Prima il problema, poi la tecnologia. Costruiamo solo ciò che ti fa risparmiare tempo o guadagnare clienti.',
    },
    {
      title: 'Chiarezza',
      description:
        'Prezzi scritti, tempi realistici, niente gergo tecnico. Sai sempre cosa stai pagando.',
    },
    {
      title: 'Affidabilità',
      description: 'Assistenza, aggiornamenti e sicurezza anche dopo la consegna.',
    },
    {
      title: 'Risultati',
      description: 'Misuriamo ore risparmiate, richieste ricevute, ordini gestiti.',
    },
  ];

  readonly legalNote =
    'Conero Lab · Ancona, Marche, Italia. Dati societari e P.IVA da inserire prima della pubblicazione definitiva.';
}

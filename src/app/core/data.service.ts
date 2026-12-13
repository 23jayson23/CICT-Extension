import { Injectable } from '@angular/core';

export interface Partner {
  id: number;
  name: string;
  contact: string;
  contactPerson: string;
  address: string;
  details: string;
  start: Date;
  end: Date;
}

export type Role = 'Super Admin' | 'Admin' | 'Basic';

export interface Account {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  role: Role;
  active: boolean;
  archived: boolean;
}

export interface Participant {
  id: string;
  name: string;
  section: string;
}

export interface Program {
  title: string;
  start: Date;
  end: Date;
  place: string;
  lead: string;
}

const DAY = 86_400_000;
const fromToday = (days: number) => new Date(new Date(Date.now() + days * DAY).setHours(9, 0, 0, 0));

/** In-memory sample data. Replace with HTTP calls once a backend exists; changes reset on reload. */
@Injectable({ providedIn: 'root' })
export class DataService {
  partners: Partner[] = [
    this.partner(1, 'Northwind Technologies', 'Maria Santos', 420),
    this.partner(2, 'Bluepeak Solutions', 'Jose Ramos', 45),
    this.partner(3, 'Harborline Systems', 'Ana Cruz', 610),
    this.partner(4, 'Summit Data Labs', 'Carlo Reyes', -12),
    this.partner(5, 'Greenfield Cooperative', 'Liza Mendoza', 230),
    this.partner(6, 'Brightpath Foundation', 'Ramon Garcia', 75),
  ];

  accounts: Account[] = [
    'Juan Dela Cruz', 'Maria Santos', 'Jose Ramos', 'Ana Cruz', 'Carlo Reyes', 'Liza Mendoza',
    'Ramon Garcia', 'Grace Villanueva', 'Paolo Aquino', 'Jenny Bautista', 'Mark Flores', 'Rhea Gonzales',
    'Noel Castillo', 'Kim Navarro', 'Dante Torres', 'Ella Domingo', 'Rico Salazar', 'Tina Mercado',
  ].map((full, i) => {
    const [firstName, ...rest] = full.split(' ');
    const lastName = rest.join(' ');
    return {
      id: i + 1,
      firstName,
      lastName,
      email: `${firstName}.${lastName.replace(/\s/g, '')}@example.com`.toLowerCase(),
      role: i === 0 ? 'Super Admin' : i < 4 ? 'Admin' : 'Basic',
      active: i % 5 !== 4,
      archived: false,
    } as Account;
  });

  participants: Participant[] = [
    'Aira Lopez', 'Ben Ocampo', 'Cara Dizon', 'Diego Pineda', 'Erika Lim', 'Francis Tan',
    'Gia Rivera', 'Hans Soriano', 'Iris Manalo', 'Jomar Cortez', 'Kyla Francisco', 'Luis Marquez',
  ].map((name, i) => ({ id: `SAMPLE-${1001 + i}`, name, section: `BSIT 4${'ABCDEFGHIJ'[i % 10]}` }));

  programs: Program[] = [
    { title: 'Digital Literacy for Barangay Staff', start: fromToday(9), end: fromToday(10), place: 'Malolos City Hall', lead: 'Grace Villanueva' },
    { title: 'Intro to Web Development Workshop', start: fromToday(24), end: fromToday(24), place: 'CICT Laboratory 2', lead: 'Paolo Aquino' },
    { title: 'Cyber Safety Seminar', start: fromToday(41), end: fromToday(41), place: 'BulSU Activity Center', lead: 'Jenny Bautista' },
  ];

  private partner(id: number, name: string, contactPerson: string, endsIn: number): Partner {
    return {
      id, name, contactPerson,
      contact: `0900 000 00${String(id).padStart(2, '0')}`,
      address: 'Sample address, Bulacan',
      details: 'Sample partnership record.',
      start: fromToday(endsIn - 730),
      end: fromToday(endsIn),
    };
  }
}

export function partnerStatus(partner: Partner): { label: string; badge: string } {
  const days = (partner.end.getTime() - Date.now()) / DAY;
  if (days < 0) return { label: 'Expired', badge: 'badge-danger' };
  if (days <= 90) return { label: 'Expiring soon', badge: 'badge-warning' };
  return { label: 'Active', badge: 'badge-success' };
}

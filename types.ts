import React from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string; // Mock password, not for production
  role?: 'admin' | 'user';
}

export interface Tool {
  id: string;
  namaUmum: string;
  namaBrand: string;
  category: string;
  latarBelakang: string;
  fungsiTujuan: string;
  fiturUtama: string;
  fiturPendukung: string;
  targetUser: string;
  benefit: string;
  teknologi: string;
  monetisasi: string;
  branding: string;
  catatan: string;
  generatedImage?: string;
  tier: number;
  xp: number;
  projectStatus: 'Planning' | 'Development' | 'Launched' | 'OnHold' | 'Archived';
  estimatedLaunchDate?: string;
  actualLaunchDate?: string;
}

export interface Task {
  id: string;
  toolId: string;
  text: string;
  completed: boolean;
}

export type Language = 'id' | 'en';
export type Theme = 'light' | 'dark';

export interface Translations {
  [key: string]: {
    [lang in Language]: string;
  };
}
import { DomainTrack, TaskItem, CertificateData } from '../types';
import { INITIAL_DOMAINS, INITIAL_TASKS, INITIAL_CERTIFICATES } from '../data/mockData';

const KEYS = {
  DOMAINS: 'axentra_domains_v2',
  TASKS: 'axentra_tasks_v2',
  CERTIFICATES: 'axentra_certificates_v2',
  ACTIVE_DOMAIN: 'axentra_active_domain_v2',
};

export function getStoredDomains(): DomainTrack[] {
  try {
    const data = localStorage.getItem(KEYS.DOMAINS);
    return data ? JSON.parse(data) : INITIAL_DOMAINS;
  } catch {
    return INITIAL_DOMAINS;
  }
}

export function getStoredTasks(): TaskItem[] {
  try {
    const data = localStorage.getItem(KEYS.TASKS);
    return data ? JSON.parse(data) : INITIAL_TASKS;
  } catch {
    return INITIAL_TASKS;
  }
}

export function getStoredCertificates(): CertificateData[] {
  try {
    const data = localStorage.getItem(KEYS.CERTIFICATES);
    return data ? JSON.parse(data) : INITIAL_CERTIFICATES;
  } catch {
    return INITIAL_CERTIFICATES;
  }
}

export function getActiveDomainId(): string {
  return localStorage.getItem(KEYS.ACTIVE_DOMAIN) || 'react-web-dev';
}

export function setActiveDomainId(id: string): void {
  localStorage.setItem(KEYS.ACTIVE_DOMAIN, id);
}

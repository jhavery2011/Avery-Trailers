export interface StatSection {
  title: string;
  subtitle: string;
  statsItems: StatItem[];
}

export interface StatItem {
  label: string;
  value: string;
  iconName: string;
}

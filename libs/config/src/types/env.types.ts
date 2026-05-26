export interface AppConfig {
  port: number;
  mode: string;
  corsOrigins: string[];
}

export interface DbConfig {
  url: string;
}

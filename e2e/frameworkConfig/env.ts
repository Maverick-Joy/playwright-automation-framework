//In this framework we are using below EnvConfigs (ex - const url = EnvConfigs.BASE_URL;)
export class EnvConfigs {
  public static readonly BASE_URL = process.env.APP_URL;
  public static readonly USERNAME = process.env.APP_USERNAME;
  public static readonly PASSWORD = process.env.APP_PASSWORD;
}

//either way we can use env config, above or below
export const envConfig = {
  url: process.env.APP_URL,
  username: process.env.APP_USERNAME,
  password: process.env.APP_PASSWORD,
};

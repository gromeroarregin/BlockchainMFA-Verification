import { Injectable } from '@angular/core';
import { environment as env } from '../environments/environment';
import { HttpClient, HttpHeaders, HttpEventType } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ExpressService {
  //Express Setup
  SERVER = env.express_SERVER;
  LOGIN_ENDPOINT = env.express_LOGIN_ENDPOINT;
  KEY_ENDPOINT = env.express_KEY_ENDPOINT;

  login = {
    alias: '',
    sec: '',
  };

  putMessage = {
    sec: '',
    address: '',
  }

  //HTTP setup
  headers: any;
  httpOptions: any;

  constructor(private http: HttpClient) { 
    this.headers = new HttpHeaders({
      'Content-Type': 'application/json'    //NO USAR JSON.stringify()!!!!!
    });
    this.httpOptions = {
      headers: this.headers,
      observe: 'response'
    }
  }

  //Express Conections
  async getStatus(alias:string): Promise<string>{
    return new Promise((resolve, reject) => {
      this.http.get<any>(this.SERVER + this.LOGIN_ENDPOINT + "/" + alias, this.httpOptions)
        .subscribe(res => {
          let login = '';
          console.log("GET login enviado ", res);
          if (res.type === HttpEventType.Response){
            login = res.body['login_status'];
          }
          resolve(login);
        },
        error => {
          console.log("Error en GET login ", error);
          reject('');
        });
      });
  }


  async getMain(alias:string): Promise<string>{
    return new Promise((resolve, reject) => {
      this.http.get<any>(this.SERVER + this.KEY_ENDPOINT + "/" + alias, this.httpOptions)
      .subscribe(res => {
        let main = '';
        console.log("GET key enviado ", res);
        if (res.type === HttpEventType.Response){
          main = res.body['mainKey'];
        }
        resolve(main);
      },
      error => {
        console.log("Error en Gey key ", error);
        reject('');
      });
    });
  }

  async putSec(alias: string, sec: string, address: string): Promise<number>{
    this.putMessage.sec = sec;
    this.putMessage.address = address;
    return new Promise((resolve, reject) => {
      this.http.put<any>(this.SERVER + this.LOGIN_ENDPOINT + "/" + alias, this.putMessage, this.httpOptions)
      .subscribe(res => {
        let status = 418;
        console.log("PUT enviado", res);
        if (res.type === HttpEventType.Response){
          status = res.status;
        }
        resolve(status);
      },
      error => {
        console.log("Error en PUT ", error);
        reject(418);
      });
    })
  }

  //TESTING!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
  async putState(state: string){
    this.http.put<any>(this.SERVER + this.KEY_ENDPOINT + "/" + state, this.login, this.httpOptions)
    .subscribe(res => {
      console.log("PUT state enviado: ", state);
    },
    error => {
      console.log("Error en PUT state", error);
    });
  }

}

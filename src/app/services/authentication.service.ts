import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { tap } from 'rxjs';


export const TOKEN = 'token';
export const ID = 'id';

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {

  constructor(private api: ApiService) { }
  
  private token:string = '';
  private id: number = 0;
  
  authenticate(username: string, password: string){
    return this.api.getUserId(username,password).pipe(
      tap((data:any) =>{
        console.log("User ID:", data);
        this.id = data;        
        this.token = 'Basic ' + btoa(`${username}:${password}`);
        sessionStorage.setItem(TOKEN,this.token);
        sessionStorage.setItem(ID,data);
      })
    )
  }
  
  logout(): void{
    sessionStorage.removeItem(TOKEN);
    sessionStorage.removeItem(ID);
  } 

  isUserLoggedIn() {
    return sessionStorage.getItem(TOKEN) !== null;
  }

  getToken(){
    return sessionStorage.getItem(TOKEN) || '';
  }

  getId(){
    return sessionStorage.getItem(ID) || '';
  }

}

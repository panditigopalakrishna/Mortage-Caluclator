import { Injectable } from '@angular/core';
import { HttpClient} from '@angular/common/http';
import { Observable ,of} from 'rxjs';
import { catchError, map, } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class LoanService {
constructor(private http:HttpClient){}
 getprediction(loandata:any):Observable<any>
 {
return this.http.post('https://127.0.0.1:5000/predict',loandata).pipe(
  map((response) => response),
   catchError(error => {
      console.error('Prediction API error:', error);
      return of({ error: true, message: 'Prediction failed', details: error });
    })
  );}
}

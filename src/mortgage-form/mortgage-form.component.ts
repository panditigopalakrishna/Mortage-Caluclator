import { Component } from '@angular/core';
import { MatProgressBarModule } 
    from '@angular/material/progress-bar';
import { FormsModule } from '@angular/forms'; 
import {MatFormFieldModule } 
        from '@angular/material/form-field'; 
import {MatSelectModule} from '@angular/material/select'
import { CommonModule } from '@angular/common';
import {MatIconModule} from '@angular/material/icon'
import { MatRadioModule } from '@angular/material/radio';
import { LoanService } from '../service/loan.service';
import{result} from '../Models/result';
import { ProgressModule,CardModule,GridModule,  } from '@coreui/angular';
import {IconDirective } from '@coreui/icons-angular'
import { freeSet } from '@coreui/icons';
import {MatTooltipModule} from '@angular/material/tooltip';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { Route } from '@angular/router';
import { NgxUiLoaderModule } from 'ngx-ui-loader';
@Component({
  selector: 'app-mortgage-form',
  standalone: true,
  imports: [MatProgressBarModule, FormsModule, MatSelectModule, MatFormFieldModule,
    CommonModule, MatRadioModule, ProgressModule, CardModule, GridModule,
    MatIconModule, MatTooltipModule, NgxUiLoaderModule],
  templateUrl: './mortgage-form.component.html',
  styleUrl: './mortgage-form.component.css'
})
export class MortgageFormComponent {
constructor(private loanservice:LoanService,private ngx:NgxUiLoaderService){}
icons=freeSet;
showbackarrow:boolean=false;
no_of_dependents=[0,1,2,3,4,5,6,7,5];
no_of_dependents_seleted:number|null=null;
step=0;
stepsize=5;
graduated=undefined;
selfemployed=undefined;
Annualincome:number|null=null;
loanamount:number|null=null;
loanterm:number|null=null;
cibilscore:number|null=null;
residentialassetvalue:number|null=null;
commercialassestvalue:number|null=null;
luxurayassestvalue:number|null=null;
bankassestvalue:number|null=null;
Loanstatus=undefined;
showDetails:boolean=false;
graduated_detail:string=''
self_employeddetail:string='';
Finalresult:result=new result();
Loanpredict:boolean=false;
hasresult:boolean=false;
dependentempty:boolean=false;
graduatedempty:boolean=false;
annualincomeempty:boolean=false;
loanamountempty: boolean = false;
cibilscoreempty: boolean = false;
residentialassetvalueempty: boolean = false;
commercialassetvalueempty: boolean = false;
luxurayassetvalueempty: boolean = false;
bankassetvalueempty: boolean = false;
selfemployedempty:boolean=false;
loantermempty:boolean=false
selected:string=''
showdataofbirth:boolean=false;
 vars = {
  '--cui-progress-bar-bg': '#5C217B'
}
today:string=new Date().toISOString().split('T')[0]
currentyear:number=+(this.today.split('-')[0])
currentmonth:number=+(this.today.split('-')[1])
currentdate:number=+(this.today.split('-')[2])
dateofbirth:Date|null=null
loaneligible:boolean=false


///caluclate the age if 18 below show error
datecalculate() {
  console.log('Today:', this.today, 'Date of Birth:', this.dateofbirth);

  if (this.dateofbirth) {
  

    const dob=new Date(this.dateofbirth)
    const birthYear = dob.getFullYear();
    let age = this.currentyear - birthYear;
     if (birthYear < 1900 || dob > new Date(this.today) || isNaN(dob.getTime())) {
      console.warn('Invalid or unrealistic date of birth');
      this.loaneligible = true;
      return;
    }
    const monthDiff = this.currentmonth - dob.getMonth();
    const dayDiff = this.currentdate - dob.getDate();

    if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
      age--;
    }

    this.loaneligible = age <= 18;
    console.log('Calculated Age:', age, '| Loan Eligible:', this.loaneligible);
  }
}



///proceed forward to next step
Proceed(){
  this.step++;
   if(this.step==0){
    this.showbackarrow=false
  }
  else{
    this.showbackarrow=true
  }
  if(this.step==2){
  this.stepsize=15
  }
  else{
    this.stepsize=10
  }
}

///continue to next steps
continue(){
  //this.step=this.step+1;
 if(this.step==0){
    this.showbackarrow=false
  }
  else{
    this.showbackarrow=true
  }

if (this.step === 2) {
      if (this.no_of_dependents_seleted == null) {
        alert("Please select number of dependents.");
        return;
      }
      this.step++;
      this.stepsize=15*this.step;
    }
    else if (this.step === 3) {
      if (this.graduated_detail == '') {
        this.graduatedempty = true;
        return;
      } else {
        this.graduatedempty = false;
        this.step++;
        this.stepsize=15*this.step;

      }
    } 
    else if (this.step === 4) {
      if (this.self_employeddetail == '') {
        this.selfemployedempty = true;
        return;
      } else {
        this.selfemployedempty = false;
        this.step++;
        this.stepsize=15*this.step;

      }
    } 
    else if (this.step === 5) {
      this.annualincomeempty = this.Annualincome == null;
      this.cibilscoreempty = this.cibilscore == null;
      this.residentialassetvalueempty = this.residentialassetvalue == null;
      this.commercialassetvalueempty = this.commercialassestvalue == null;
      this.luxurayassetvalueempty = this.luxurayassestvalue == null;
      this.bankassetvalueempty = this.bankassestvalue == null;

      const hasErrors =
        this.annualincomeempty ||
        this.cibilscoreempty ||
        this.residentialassetvalueempty ||
        this.commercialassetvalueempty ||
        this.luxurayassetvalueempty ||
        this.bankassetvalueempty;

      if (hasErrors) {
        return; 
      }
   

      this.step++; 
      this.stepsize=15*this.step;

    }
     else if(this.step === 6){
      this.loanamountempty= this.loanamount==null;
      this.loantermempty=this.loanterm==null;
      const notentered=this.loanamountempty||this.loantermempty;
      if(notentered){
        return;
      }
      this.step++;
      this.stepsize=15*this.step;

    }

  if(this.step==7){
    this.showDetails=true;
    this.stepsize=100;
  }
}



///creating a json for api 
Jsoncreation(){
  const sample_data = [{
    " no_of_dependents": this.no_of_dependents_seleted,
    " education": this.graduated_detail==='yes'?0:1,
    " self_employed": this.self_employeddetail==='yes'?1:0,
    " income_annum": this.Annualincome,
    " loan_amount": this.loanamount,
    " loan_term": this.loanterm,
    " cibil_score": this.cibilscore,
    " residential_assets_value": this.residentialassetvalue,
    " commercial_assets_value": this.commercialassestvalue,
    " luxury_assets_value": this.luxurayassestvalue,
    " bank_asset_value": this.bankassestvalue,
  }];
  return sample_data
}



///api called here
submit() {
  this.ngx.start();

  try {
    const Loan_data = this.Jsoncreation();

    this.loanservice.getprediction(Loan_data).subscribe({
      next: (response) => {
        this.showDetails = false;
        this.Finalresult = response;
        this.hasresult = true;

        if (response.Loan_status === 0) {
          this.Loanpredict = true;
        }

        console.log(response);
        this.ngx.stop();
      },
      error: (err) => {
        console.error('Prediction error:', err);
        this.ngx.stop();
        alert('Something went wrong. Please try again.');
      }
    });
  } catch (err) {
    console.error('Unexpected error in submit:', err);
   this.ngx.stop();
    alert('Unexpected error occurred.');
  }
}



//// when u click on edit information
edit(){
  this.step=1;
  this.showDetails=false;
  this.stepsize=15*this.step;
}

//// in text fields when the input changes
onInputChange(field: string) {
  switch (field) {
    case 'annualincome':
      this.annualincomeempty = this.Annualincome==null ;
      break;
    case 'cibilscore':
      this.cibilscoreempty = this.cibilscore==null;
      break;
    case 'residentialassetvalue':
      this.residentialassetvalueempty =this.residentialassetvalue==null;
      break;
    case 'commercialassestvalue':
      this.commercialassetvalueempty = this.commercialassestvalue==null;
      break;
    case 'luxurayassestvalue':
      this.luxurayassetvalueempty = this.luxurayassestvalue==null;
      break;
    case 'bankassestvalue':
      this.bankassetvalueempty = this.bankassestvalue==null;
      break;
    case 'loanamount':
      this.loanamountempty=this.loanamount==null;
      break;
    case 'loanterm':
      this.loantermempty=this.loanterm==null;
      break;
  }
}


////to handel non numeric values in input fields
handleNumericInput(event: any, fieldName: string, max: number, min: number = 0): void {
  let input = event.target.value;

  // Remove non-digits and leading zeros
  let sanitized = input.replace(/[^0-9]/g, '')
  if (sanitized.length > 1) {
    sanitized = sanitized.replace(/^0+/, '');
}
  let numericValue = sanitized ? +sanitized : null;

  // Enforce max and min bounds
  if (numericValue !== null) {
    if (numericValue > max) numericValue = max;
    if (numericValue <= min) numericValue = min;
  }

  // Set the value on the component field
  (this as any)[fieldName] = numericValue;

  // Update input box display
  event.target.value = numericValue?.toString() || '';
}

//// For back button
goback(){
  
  this.step--;
  if(this.step==0){
    this.showbackarrow=false
      this.stepsize=5

  }
  else if(this.step==1){
    this.stepsize=10;
  }
  else{
    this.showbackarrow=true
    this.stepsize=this.step*15
    this.showDetails=false
  }
}

////Grauate select
selectgraduate(option:string){
  this.graduated_detail=this.graduated_detail===option?'':option;
}
////selfemployeeed select
selectemployeed(option:string){
  this.self_employeddetail=this.self_employeddetail===option?'':option
}


///to reload the page when u click close on result
reload(){
window.location.reload()
}
}

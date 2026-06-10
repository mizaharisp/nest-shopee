import { Component } from '@angular/core';
import { Corousel } from '../corousel/corousel';

@Component({
selector:'app-home',
standalone:true,
imports:[Corousel],
templateUrl:'./home.html',
styleUrl:'./home.css'
})
export class Home{}
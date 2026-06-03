import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Payment } from '../interface/payment.interface';

@Injectable({
    providedIn: 'root'
})
export class PaymentApiService {
    constructor(private readonly http: HttpClient) { }

    getPaymentMethods(baseApi: string): Observable<Payment[]> {
        return this.http.get<Payment[]>(`${baseApi}/paymentMethods`);
    }
}

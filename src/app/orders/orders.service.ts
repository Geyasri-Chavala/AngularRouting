import { Injectable } from "@angular/core";

@Injectable({providedIn:"root"})
export class OrdersService{
    getOrders(){
        return [
            {
              OrderID   : 1234,
              OrderName : "veg-FoodItem",
              OrderLocation : "AP",


        },
        {
            OrderID   : 4422,
              OrderName : "Nonveg-FoodItem",
              OrderLocation : "AP",
        },
    ];
}
}




    












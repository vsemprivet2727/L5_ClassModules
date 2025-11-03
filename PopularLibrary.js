define(['./Library'], function(Library) {
    class PopularLibrary extends Library {
    constructor(amountOfBooks,name,isOpen,amountOfVisiters){
        super(amountOfBooks,name,isOpen);
        this._amountOfVisiters = amountOfVisiters;
    }

    set amountOfVisiters(value){
        if (typeof value!=='number') throw new TypeError('Кол-во посетителей - число');
        this._amountOfVisiters = value;
    }
    get amountOfVisiters(){
        return this._amountOfVisiters;
    }


    static clone(){
        temp = super.clone()
            .then(temp.amountOfVisiters = this.amountOfVisiters);
    }
    
    show(){
        return super.show()+`\nКол-во посетителей ${this.amountOfVisiters}`; 
    }
    }
    return PopularLibrary;
});
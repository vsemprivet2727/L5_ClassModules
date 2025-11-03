define([], function(){ 
    class Library {
    constructor(amountOfBooks, name, isOpen){
        this._amountOfBooks = amountOfBooks;
        this._name = name;
        this._isOpen = isOpen;
    }
    set amountOfBooks(value){
        if (typeof value!=='number') throw new TypeError('кол-во книг - число');
        this._amountOfBooks = value;
    }
    set name(value){
        if (typeof value!=='string') throw new TypeError('название - строка');
        this._name = value.trim();
    }
    set isOpen(value){
        if(typeof value !== 'boolean') throw new TypeError('открыто - булеан');
        this._isOpen = value;
    }

    get amountOfBooks(){
        return this._amountOfBooks;
    }
    get name(){
        return this._name;
    }
    get isOpen(){
        return this._isOpen;
    }

    delete(){
        delete this;
    }

    copy(){
        return this;
    }

    static clone(){
        return constructor(this.amountOfBooks, this.name, this.isOpen);
    }

    #GiveBookToLibrary(){
        this.amountOfBooks++;
    }

    show(){
        return `Название ${this.name}\nКол-во книг ${this.amountOfBooks}\nОткрыта? ${this.isOpen}`;
    }
}
return Library;
});
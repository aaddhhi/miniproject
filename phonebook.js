const prompt= require("prompt-sync")();
let contacts=[];
while(true){
    console.log("\n===== PHONE BOOK =======");

    console.log("1.Add Contact");
    console.log("2.Display Contacts");
    console.log("3.Edit Contact");
    console.log("4.Delete Contact");
    console.log("5.Exitt");

    let choice= Number(prompt("Enter your choice:"));

    if(choice===1){
        let name=prompt("Enter Name: ");
        let phone=prompt("Enter Phone Number: ");
        let contact={
            name,
            phone
        };
        contacts.push(contact);
        console.log("Contact Added Successfully");
    }

    else if(choice===2){
        console.log("\n--- Contact List ----");
        if(contacts.length===0){
            console.log("No Contacts found");
        }
        else{
            for(let i=0;i<contacts.length;i++){
                console.log(i+1,contacts[i].name,contacts[i].phone);
            }
        }
    }

    else if(choice===3){
        let oldName=prompt("Enter Name to edit: ");
        let found=false;
        for(let i=0;i<contacts.length;i++){
            if(contacts[i].name===oldName){
                let newName=prompt("Enter New Name: ");
                let newPhone=prompt("Enter New Phone: ");
                contacts[i].name=newName;
                contacts[i].phone=newPhone;
                found=true;
                console.log("Contact Updated");
            }
        }
        if(!found){
            console.log("Contact Not Found");
        }
    }

    else if(choice===4){
        let deleteName=prompt("Enter Name to Delete: ");
        let found=false;
        for(let i=0;i<contacts.length;i++){
            if(contacts[i].name===deleteName){
                contacts.splice(i,1);
                found=true;
                console.log("Contact Deleted");
                break;
            }
        }
        if(!found){
            console.log("Contact Not found");
        }
    }
    else if(choice===5){
        console.log("Exiting PhoneBook");
        break;
    }
    else{
        console.log("Invalid Choice");
    }
}
//commander is a dependency that is used to create various command line interfaces
//assignment1 : create a CLI that lets a user specify a file path and then the nodejs process counts the no of words inside it
import fs from 'fs'
import {Command} from 'commander'
import { boolean, file } from 'zod';
const program = new Command();
program
.name("commanderjs")
.description("The dependency used to create CLIs")
.version('10.0.0');

program
   .command('count')
   //<> if the option is necessary and [] if it is optional
   .argument('<file>', 'specify the filepath') //passed by the user
   .action((file) => {
    console.log(process.argv); //provides all the CLIs
    const content = fs.readFile(file, 'utf-8', (err, data) => {
        if(err)
            console.log(err);
        else{
            //trim() is used to remove leading and trailing whitespaces, split() is used to create an array with all the words separately 
            // as elements of the array and then it returns the array as o/p... filter() is used to check whether the file is empty or not 
            // if yes, we return an empty string
            // let words = 0;
            // for(let i = 0; i < data.length; i++){
            //     if(data[i] === " ")
            //         words++;
            // }
            // console.log("the data has" + (words + 1) + "words");
            let words = data.trim().split(/\s+/).filter(Boolean);
            console.log(`the data has ${words.length} words`);
        }
    })
})

program
.command('count_se')
   //<> if the option is necessary and [] if it is optional
.argument('<file>', 'specify the filepath')
.action((file) => {
    const content = fs.readFile(file, 'utf-8', (err, data) => {
        if(err)
            console.log(err);
        else{
            //trim() is used to remove leading and trailing whitespaces, split() is used to create an array with all the words separately 
            // as elements of the array and then it returns the array as o/p... filter() is used to check whether the file is empty or not 
            // if yes, we return an empty string
            // let words = 0;
            // for(let i = 0; i < data.length; i++){
            //     if(data[i] === " ")
            //         words++;
            // }
            // console.log("the data has" + (words + 1) + "words");
            let sentences = data.trim().split(/\n/).filter(Boolean);
            console.log(`the data has ${sentences.length} sentences`);
        }
    })
})

program.parse();

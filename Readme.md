# Workflow Builder

hey! this is my workflow builder project for college. its pretty simple to run.

## what you need
- node.js (just download from nodejs.org if you dont have it)
- any code editor (i use vs code)

## how to run

**IMPORTANT:** make sure youre in the right folder!

1. copy this whole folder to your computer
2. open vs code and open THIS folder (workflow-builder)
3. open terminal (ctrl + )
4. your path should look like this:
   
   C:\whatever\whatever\workflow-builder>
   ```
   if it doesnt end with `workflow-builder> then type:
   
   cd workflow-builder
   

5. if you have `node_modules` folder already:
   ```
   npm run dev
   ```

6. if you dont have `node_modules` or get error:
   ```
   npm install
   npm run dev
   ```

7. open browser and go to: http://localhost:5173/

thats it! if it shows something like "VITE ready" then its working.

## what it does
- make workflows with different nodes
- edit node names (just click on them)
- delete nodes
- save your workflow as json file
- see stats of your workflow

## if something breaks
- make sure youre in workflow-builder folder (this is like 90% of problems lol)
- check if node is installed: `node --version`
- delete node_modules and run `npm install` again
- close the terminal and try again



---

made this for my web dev class. hope it helps if you need to run it!

**tip:** always check your terminal path ends with workflow-builder> before running any command. saved me so many times.
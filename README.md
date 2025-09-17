# Simple Logger

This is a simple logging library that allows you to create an instance of the logger with the namespace for your project.  
When the logger is called it will output the respective type of log to the console.
It also accepts a callback that can be used to store the data where you prefer.
The logger returns the logging data when called

## Example usage

`const myLogger = new SimpleLogger('my logger', callback)`
Info Log
`myLogger.info('this is some info messaged)`

## Running locally
 - setup project with `npm install`
 - run tests with `npm run test`
 - build for distribution with `tsc`
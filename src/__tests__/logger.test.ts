/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-empty-function */
import SimpleLogger from "../logger"

describe('Simple Logger', () => {
    test('create new instance of simple logger', ()=>{
        const newLogger = new SimpleLogger('testLogger', ()=>{})
        expect(newLogger.nameSpace).toBe('testLogger')
    })
    test('debug logs', () => {
        const newLogger = new SimpleLogger('testLogger', ()=>{})
        expect(newLogger.debug({message:'this is a debug message', code: '123', metadata: {some: 'thing'}})).toEqual( {
      "code": "123",
        "message": "this is a debug message",
      "metadata":{
        "some": "thing",
      },
      "type": "Debug"})})

      test('info logs', () => {
        const newLogger = new SimpleLogger('testLogger', ()=>{})
        expect(newLogger.info({message:'this is an info message', code: '123', metadata: {some: 'thing'}})).toEqual( {
      "code": "123",
        "message": "this is an info message",
      "metadata":{
        "some": "thing",
      },
      "type": "Info"})})

      test('warning logs', () => {
        const newLogger = new SimpleLogger('testLogger', ()=>{})
        expect(newLogger.warning({message:'this is a warning message', code: '123', metadata: {some: 'thing'}})).toEqual( {
      "code": "123",
        "message": "this is a warning message",
      "metadata":{
        "some": "thing",
      },
      "type": "Warning"})})

      test('error logs', () => {
        const newLogger = new SimpleLogger('testLogger', ()=>{})
        expect(newLogger.error({message:'this is an error message', code: '123', metadata: {some: 'thing'}})).toEqual( {
      "code": "123",
        "message": "this is an error message",
      "metadata":{
        "some": "thing",
      },
      "type": "Error"})})

})

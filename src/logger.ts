enum LoggerTypes {
  DEBUG = "Debug",
  INFO = "Info",
  WARNING = "Warning",
  ERROR = "Error",
}

interface LogData {
  type: LoggerTypes;
  message: string;
  code?: string;
  metadata?: Record<string, string>;
}

class SimpleLogger {
  nameSpace: string;
  loggingCallback: (LogData) => void;
  constructor(nameSpace: string, loggingCallback: (LogData) => void) {
    this.nameSpace = nameSpace;
    this.loggingCallback = loggingCallback;
  }

  debug({ message, metadata, code }: Partial<LogData>): LogData {
    console.debug(
      this.composeMessage({ type: LoggerTypes.DEBUG, message, code, metadata })
    );

    return this.saveLogData({
      type: LoggerTypes.DEBUG,
      message,
      metadata,
      code,
    });
  }

  info({ message, metadata, code }: Partial<LogData>) {
    console.log(
      this.composeMessage({ type: LoggerTypes.INFO, message, code, metadata })
    );

    return this.saveLogData({
      type: LoggerTypes.INFO,
      message,
      metadata,
      code,
    });
  }

  warning({ message, metadata, code }: Partial<LogData>) {
    console.warn(
      this.composeMessage({
        type: LoggerTypes.WARNING,
        message,
        code,
        metadata,
      })
    );

    return this.saveLogData({
      type: LoggerTypes.WARNING,
      message,
      metadata,
      code,
    });
  }

  error({ message, metadata, code }: Partial<LogData>) {
    console.error(
      this.composeMessage({ type: LoggerTypes.ERROR, message, code, metadata })
    );

    return this.saveLogData({
      type: LoggerTypes.ERROR,
      message,
      metadata,
      code,
    });
  }

  composeMessage(logData: LogData): string {
    let logMessage = `${logData.type} [${this.nameSpace}] [${logData.code}]: ${logData.message}`;
    if (logData.metadata) {
      logMessage += ` | {${this.stringifyMetadata(logData.metadata)}}`;
    }
    return logMessage;
  }

  //
  saveLogData(logData: LogData): LogData {
    this.loggingCallback(logData);
    return logData;
  }

  stringifyMetadata(metadata) {
    let metadataString = "";
    for (const [key, value] of Object.entries(metadata)) {
      // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
      metadataString = `${key}: ${value}, `;
    }
    return metadataString;
  }
}

export default SimpleLogger;

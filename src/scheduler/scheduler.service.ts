import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import axios from 'axios';

@Injectable()
export class SchedulerService {
  private readonly logger = new Logger(SchedulerService.name);

  @Cron('0 */10 * * * *')
  handleCron() {
    this.logger.log('hello replica1');

    axios.get('https://meesho-backend-s2wx.onrender.com/') // Tamari Render app ni URL ahi mukvi
      .then(() => {
        this.logger.log('Keep-alive ping sent: ' + new Date().toLocaleTimeString());
      })
      .catch((err: { message: any; }) => {
        this.logger.error('Ping error:', err.message);
      });
  }
}
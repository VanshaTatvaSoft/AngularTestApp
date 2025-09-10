import { Component, TemplateRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TsCalendarComponent, TsCalendarConfig, TsCalendarDateFormat, TsEventDisplayEnum, TsIntialViewEnum } from 'ts-components/calendar';
import { TsTooltipConfig } from 'ts-components/calendar/src/models/ts-calender-tooltip.config';
import { TsToolbarInputConfig } from 'ts-components/calendar/src/models/ts-toolbar-input.config';

@Component({
  selector: 'app-calendar-card',
  standalone: true,
  imports: [CommonModule, TsCalendarComponent],
  templateUrl: './calendar-card.component.html',
  styleUrl: './calendar-card.component.css'
})
export class CalendarCardComponent {
  @ViewChild('tooltipTemplate', { static: true }) tooltipTemplate!: TemplateRef<any>;

  events = [
    {
      title: 'test date 1',
      start: new Date(),
      end: new Date(new Date().setHours(new Date().getHours() + 2)),
      color: '#57B9FF',
      extendedProps: {
        description: 'Discuss project updates',
        location: 'Conference Room A'
      }
    },
    {
      title: 'test date 2',
      start: new Date('2025-09-10'),
      allDay: true,
      color: ' #FFEF00',
      extendedProps: {
        description: 'Discuss project updates',
        location: 'Conference Room A'
      }
    }
  ]

  calenderToolBarConfig: TsToolbarInputConfig = {
    // left: ['prev','today','next'],
    left: ['title'],
    // right: ['dayGridMonth', 'timeGridWeek', 'timeGridDay', 'listWeek'],
  }

  customDateFormat: TsCalendarDateFormat = {
    timeGridDay: {
      titleFormat: 'MMMM DD, YYYY',
      dayHeaderFormat: 'dddd'
    },
    dayGridMonth: {
      titleFormat: 'MMM-YYYY',
      dayHeaderFormat: 'ddd'
    },
    timeGridWeek: {
      titleFormat: {
        startDate: 'MMM D',
        endDate: 'D, YYYY'
      },
      dayHeaderFormat: 'ddd M/D'
    }
  };

  calendarConfig: TsCalendarConfig<any>= {
    displayTextKey: 'title',
    events: this.events,
    eventDisplay: TsEventDisplayEnum.Block,
    initialView: TsIntialViewEnum.DayGridMonth,
    weekends: true,
    dayMaxEvents: 1,
    fixedWeekCount: false,
    headerToolbar: this.calenderToolBarConfig,
    callback: (data: any) => console.log('Calendar action triggered:', data),
    datesSetCallback: (data) => console.log('Dates changed:', data),
    tooltipConfig: {
      tooltipEnable: true,
      tooltipCustomRenderTemplate: this.tooltipTemplate
    } as TsTooltipConfig,
    height: '380px',
    dateFormat: this.customDateFormat,
  }
}

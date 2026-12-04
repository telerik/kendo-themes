import { JSDOM } from 'jsdom';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import {
    Calendar,
    CalendarCell,
    CalendarHeader,
    CalendarHeaderTemplate,
    CalendarInfinite,
    CalendarNav,
    CalendarNavNextButton,
    CalendarNavPrevButton,
    CalendarNavTodayButton,
    CalendarTable,
    CalendarTableRow,
    CalendarTitle,
} from '../src/calendar';
import { MultiViewCalendar } from '../src/multiviewcalendar';

describe('Calendar header parts', () => {
    it('renders the header as a children-only shell and forwards its HTML attributes', () => {
        const markup = renderToStaticMarkup(
            <CalendarHeader
                className="custom-header"
                data-testid="calendar-header"
                orientation="vertical"
            >
                <span className="custom-content">Custom content</span>
            </CalendarHeader>
        );
        const dom = new JSDOM(markup);
        const header = dom.window.document.querySelector('.k-calendar-header');

        expect(header?.classList.contains('custom-header')).toBe(true);
        expect(header?.classList.contains('k-vstack')).toBe(true);
        expect(header?.getAttribute('data-testid')).toBe('calendar-header');
        expect(header?.textContent).toBe('Custom content');
        expect(header?.querySelector('button')).toBeNull();
        dom.window.close();
    });

    it('composes independently stateful title and navigation button specs in the header template', () => {
        const markup = renderToStaticMarkup(
            <CalendarHeaderTemplate
                calendarTitleText="2000 - 2099"
                calendarView="century"
                data-testid="calendar-header-template"
                dir="rtl"
                orientation="vertical"
                size="small"
                titleId="calendar-title"
                navigationProps={{
                    className: 'custom-calendar-nav',
                    'data-testid': 'calendar-nav-wrapper',
                }}
                titleButtonProps={{ hover: true }}
                previousButtonProps={{ focus: true }}
                todayButtonProps={{ disabled: true }}
                nextButtonProps={{ hover: true }}
            >
                <span className="extra-header-content">Extra</span>
            </CalendarHeaderTemplate>
        );
        const dom = new JSDOM(markup);
        const { document } = dom.window;
        const header = document.querySelector('.k-calendar-header');
        const title = header?.querySelector<HTMLButtonElement>('.k-calendar-title');
        const navigation = header?.querySelector('.k-calendar-nav');
        const previous = navigation?.querySelector<HTMLButtonElement>('.k-calendar-nav-prev');
        const today = navigation?.querySelector<HTMLButtonElement>('.k-calendar-nav-today');
        const next = navigation?.querySelector<HTMLButtonElement>('.k-calendar-nav-next');

        expect(header?.classList.contains('k-vstack')).toBe(true);
        expect(header?.getAttribute('data-testid')).toBe('calendar-header-template');
        expect(header?.hasAttribute('calendarview')).toBe(false);
        expect(header?.hasAttribute('titleid')).toBe(false);
        expect(header?.hasAttribute('dir')).toBe(false);
        expect(header?.hasAttribute('showtoday')).toBe(false);
        expect(header?.hasAttribute('shownavigationbuttons')).toBe(false);
        expect(title?.id).toBe('calendar-title');
        expect(title?.hasAttribute('calendarview')).toBe(false);
        expect(title?.hasAttribute('calendartitletext')).toBe(false);
        expect(title?.hasAttribute('titleid')).toBe(false);
        expect(title?.disabled).toBe(true);
        expect(title?.getAttribute('aria-disabled')).toBe('true');
        expect(title?.getAttribute('aria-label')).toBe('Navigate to parent view: 2000 - 2099');
        expect(title?.classList.contains('k-hover')).toBe(true);
        expect(title?.classList.contains('k-button-sm')).toBe(true);
        expect(navigation?.classList.contains('custom-calendar-nav')).toBe(true);
        expect(navigation?.getAttribute('data-testid')).toBe('calendar-nav-wrapper');
        expect(previous?.classList.contains('k-focus')).toBe(true);
        expect(previous?.querySelector('.k-svg-icon')?.classList.contains('k-svg-i-chevron-right')).toBe(true);
        expect(today?.disabled).toBe(true);
        expect(today?.textContent).toBe('Today');
        expect(next?.classList.contains('k-hover')).toBe(true);
        expect(next?.querySelector('.k-svg-icon')?.classList.contains('k-svg-i-chevron-left')).toBe(true);
        expect(header?.lastElementChild?.classList.contains('extra-header-content')).toBe(true);
        dom.window.close();
    });

    it('keeps Calendar and MultiViewCalendar grid labels linked to the rendered title', () => {
        const markup = renderToStaticMarkup(
            <div>
                <Calendar data-testid="calendar" calendarTitleText="March 2023">
                    <CalendarTable>
                        <CalendarTableRow><CalendarCell text="1" /></CalendarTableRow>
                    </CalendarTable>
                </Calendar>
                <CalendarInfinite
                    data-testid="calendar-infinite"
                    calendarTitleText="April 2018"
                    showNavigation={false}
                    showWeekdays={false}
                >
                    <CalendarTableRow><CalendarCell text="1" /></CalendarTableRow>
                </CalendarInfinite>
                <MultiViewCalendar data-testid="multiview-calendar" calendarTitleText="March - April 2023">
                    <CalendarTable>
                        <CalendarTableRow><CalendarCell text="1" /></CalendarTableRow>
                    </CalendarTable>
                </MultiViewCalendar>
            </div>
        );
        const dom = new JSDOM(markup);
        const { document } = dom.window;
        const assertions = [
            [ document.querySelector('[data-testid="calendar"]'), '.k-calendar-view' ],
            [ document.querySelector('[data-testid="calendar-infinite"]'), 'table[role="grid"]' ],
            [ document.querySelector('[data-testid="multiview-calendar"]'), '.k-calendar-view' ],
        ] as const;

        for (const [root, gridSelector] of assertions) {
            const title = root?.querySelector<HTMLButtonElement>('.k-calendar-title');
            const grid = root?.querySelector(gridSelector);
            expect(title?.id).toBeTruthy();
            expect(grid?.getAttribute('aria-labelledby')).toBe(title?.id);
            expect(root?.querySelector('.k-calendar-header')?.hasAttribute('calendarview')).toBe(false);
        }
        dom.window.close();
    });

    it('allows the title, navigation wrapper, and each navigation button to render on their own', () => {
        const markup = renderToStaticMarkup(
            <div>
                <CalendarTitle calendarTitleText="May 2024" focus />
                <CalendarNav data-testid="calendar-nav">
                    <CalendarNavPrevButton hover />
                    <CalendarNavTodayButton calendarTodayText="Today" disabled />
                    <CalendarNavNextButton focus dir="rtl" />
                </CalendarNav>
            </div>
        );
        const dom = new JSDOM(markup);
        const { document } = dom.window;

        expect(document.querySelector('.k-calendar-title')?.textContent).toBe('May 2024');
        expect(document.querySelector('.k-calendar-title')?.classList.contains('k-focus')).toBe(true);
        expect(document.querySelector('[data-testid="calendar-nav"]')?.children.length).toBe(3);
        expect(document.querySelector('.k-calendar-nav-prev')?.classList.contains('k-hover')).toBe(true);
        expect(document.querySelector('.k-calendar-nav-today')?.hasAttribute('disabled')).toBe(true);
        expect(document.querySelector('.k-calendar-nav-next')?.classList.contains('k-focus')).toBe(true);
        dom.window.close();
    });
});

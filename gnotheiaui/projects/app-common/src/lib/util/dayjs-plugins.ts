import dayjs from 'dayjs';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';
import minMax from 'dayjs/plugin/minMax';
import quarterOfYear from 'dayjs/plugin/quarterOfYear';
import weekDay from 'dayjs/plugin/weekday';

dayjs.extend(weekDay); // use plugin globally // TODO: load from config file on demand?
dayjs.extend(quarterOfYear); // use plugin globally // TODO: load from config file on demand?
dayjs.extend(isSameOrAfter); // use plugin globally // TODO: load from config file on demand?
dayjs.extend(isSameOrBefore); // use plugin globally // TODO: load from config file on demand?
dayjs.extend(minMax); // use plugin globally // TODO: load from config file on demand?

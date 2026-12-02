export function dateKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
}
export function shiftDate(key, days) { const d = new Date(`${key}T12:00:00`); d.setDate(d.getDate()+days); return dateKey(d); }
export function weekDates(key) { const d = new Date(`${key}T12:00:00`); const offset=(d.getDay()+6)%7; return Array.from({length:7},(_,i)=>shiftDate(key,i-offset)); }
export function streak(habit, today=dateKey()) {
  let day=habit.checks[today] ? today : shiftDate(today,-1), count=0;
  while(habit.checks[day] && day>=habit.created) { count++; day=shiftDate(day,-1); }
  return count;
}
export function completion(habits, dates, today=dateKey()) {
  let done=0,total=0;
  habits.filter(h=>!h.archived).forEach(h=>dates.forEach(d=>{if(d>=h.created&&d<=today){total++;if(h.checks[d])done++;}}));
  return {done,total,percent:total?Math.round(done/total*100):0};
}
export function validData(value) {
 return value?.version===1 && Array.isArray(value.habits) && value.habits.every(h=>typeof h.id==='string'&&typeof h.name==='string'&&typeof h.note==='string'&&['Mind','Body','Life'].includes(h.category)&&['sage','blue','rose','gold'].includes(h.color)&&/^\d{4}-\d{2}-\d{2}$/.test(h.created)&&h.checks&&typeof h.checks==='object'&&!Array.isArray(h.checks)&&Object.entries(h.checks).every(([k,v])=>/^\d{4}-\d{2}-\d{2}$/.test(k)&&v===true));
}

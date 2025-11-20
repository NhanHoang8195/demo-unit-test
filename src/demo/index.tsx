import { formatDate } from './util';

function calculateText(data: any) {
    return `ConfirmDialog return success ${data}`
}


export function ConfirmDialog(props: any) {

  const date = props?.date;
  const formattedDate = formatDate(date, 'YYYY-MM-DD');
  const text = calculateText(props.count); // simulating calculate sum from API
  return (
    <div>
      <p data-testid="date">{formattedDate}</p>
      <p data-testid="sum">{text}</p>
      <button className='btn bg-red-500' data-testId="cancel" onClick={() => {}}>Cancel</button>
      <button className='btn bg-green-500' data-testId="submit" onClick={() => {}}>Submit</button>
    </div>
  );
}

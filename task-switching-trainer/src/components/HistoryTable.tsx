import type { SessionStats } from '../types/game';

type Props = {
  history: SessionStats[];
};

export const HistoryTable = ({ history }: Props) => {
  return (
    <table className="history-table">
      <thead>
        <tr>
          <th>Дата</th>
          <th>Средняя реакция</th>
          <th>Ошибки</th>
          <th>Гибкость</th>
        </tr>
      </thead>

      <tbody>
        {
          history.map((item) => (
            <tr key={item.id}>
              <td>{item.date}</td>
              <td>{item.averageReaction}</td>
              <td>{item.errors}</td>
              <td>{item.flexibilityIndex}</td>
            </tr>
          ))
        }
      </tbody>
    </table>
  );
};
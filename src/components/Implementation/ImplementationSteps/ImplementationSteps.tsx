import ImplementationStep from "../ImplementationStep/ImplementationStep";
import styles from "./ImplementationSteps.module.css";

const steps = [
  {
    number: "01",
    title: "Определяем сценарий для пилота",
    description: "Выбираем процесс, где Snapbuild быстрее всего даст заметный результат: запуск кампаний, создание лендингов или адаптация контента.",
    detail: "Совместная сессия с маркетингом, дизайном и IT",
  },
  {
    number: "02",
    title: "Собираем правила вашего бренда",
    description: "Переносим компоненты, токены, типографику и контентные ограничения в рабочую среду платформы.",
    detail: "Дизайн-система становится источником правды",
  },
  {
    number: "03",
    title: "Запускаем пилот на реальных задачах",
    description: "Команда создаёт первые материалы в Snapbuild, а мы помогаем настроить шаблоны и проверить качество результата.",
    detail: "Не демо, а материалы для ваших каналов",
  },
  {
    number: "04",
    title: "Масштабируем на всю команду",
    description: "Настраиваем роли, доступы и процессы публикации, обучаем пользователей и развиваем библиотеку сценариев.",
    detail: "Управляемое внедрение без потери контроля",
  },
] as const;

export default function ImplementationSteps() {
  return (
    <ol className={styles.steps}>
      {steps.map((step) => <ImplementationStep key={step.number} {...step} />)}
    </ol>
  );
}

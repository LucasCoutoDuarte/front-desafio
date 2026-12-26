const dateTime = new Intl.DateTimeFormat("pt-BR", {
  weekday: "short",
  day: "2-digit",
  month: "long",
  hour: "2-digit",
  minute: "2-digit",
});

const day = new Intl.DateTimeFormat("pt-BR", { dateStyle: "long" });

export const formatDateTime = (value) => dateTime.format(new Date(value));

export const formatDate = (value) => day.format(new Date(value));

// formato aceito por <input type="datetime-local">, no fuso de quem usa
export const toInputDateTime = (date) => {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60 * 1000);
  return local.toISOString().slice(0, 16);
};

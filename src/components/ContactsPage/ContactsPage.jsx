import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  addContact,
  deleteContact,
  fetchContacts,
} from '../../redux/contactsSlice';
import { setFilter } from '../../redux/filterSlice';
import {
  selectContactFilter,
  selectContacts,
  selectContactsError,
  selectIsLoading,
} from '../../redux/selectors';
import styles from './ContactsPage.module.css';

export const ContactsPage = () => {
  const dispatch = useDispatch();
  const contacts = useSelector(selectContacts);
  const filter = useSelector(selectContactFilter);
  const isLoading = useSelector(selectIsLoading);
  const error = useSelector(selectContactsError);

  useEffect(() => {
    dispatch(fetchContacts());
  }, [dispatch]);

  const handleSubmit = async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const result = await dispatch(
      addContact({
        name: form.elements.name.value.trim(),
        number: form.elements.number.value.trim(),
      })
    );

    if (addContact.fulfilled.match(result)) {
      form.reset();
    }
  };

  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <p className={styles.eyebrow}>ВАШ ПРОСТІР</p>
        <h1>Книга контактів</h1>
        <p className={styles.subtitle}>
          Усі важливі люди — в одному місці.
        </p>
      </header>

      <section className={styles.panel} aria-labelledby="add-contact-title">
        <div className={styles.panelHeading}>
          <div>
            <p className={styles.eyebrow}>НОВИЙ ЗАПИС</p>
            <h2 id="add-contact-title">Додати контакт</h2>
          </div>
          <span className={styles.headingIcon} aria-hidden="true">
            +
          </span>
        </div>
        <form className={styles.contactForm} onSubmit={handleSubmit}>
          <label>
            Ім&apos;я
            <input
              autoComplete="name"
              name="name"
              placeholder="Наприклад, Марія Коваль"
              required
              type="text"
            />
          </label>
          <label>
            Номер телефону
            <input
              autoComplete="tel"
              name="number"
              placeholder="+380 00 000 00 00"
              required
              type="tel"
            />
          </label>
          <button
            className={styles.primaryButton}
            disabled={isLoading}
            type="submit"
          >
            Додати контакт
          </button>
        </form>
      </section>

      <section className={styles.contactsSection} aria-labelledby="contacts-title">
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>ВАША КОЛЕКЦІЯ</p>
            <h2 id="contacts-title">Контакти</h2>
          </div>
          <span className={styles.contactCount}>{contacts.length}</span>
        </div>

        <label className={styles.searchField}>
          <span className="visually-hidden">Пошук контакту</span>
          <span aria-hidden="true" className={styles.searchIcon}>
            ⌕
          </span>
          <input
            onChange={event => dispatch(setFilter(event.target.value))}
            placeholder="Знайти за ім’ям..."
            type="search"
            value={filter}
          />
        </label>

        {error && (
          <p className={styles.error} role="alert">
            Не вдалося виконати запит: {error}
          </p>
        )}

        {isLoading && contacts.length === 0 && (
          <p className={styles.status} role="status">
            Завантаження контактів…
          </p>
        )}

        {!isLoading && !error && contacts.length === 0 && (
          <div className={styles.emptyState}>
            <span className={styles.emptyIcon} aria-hidden="true">
              ✳
            </span>
            <p>{filter ? 'Нічого не знайдено' : 'Контактів поки немає'}</p>
            <span>
              {filter
                ? 'Спробуйте змінити пошуковий запит.'
                : 'Додайте перший контакт за допомогою форми вище.'}
            </span>
          </div>
        )}

        {contacts.length > 0 && (
          <ul className={styles.contactList}>
            {contacts.map(({ id, name, number }) => (
              <li className={styles.contactCard} key={id}>
                <div className={styles.avatar} aria-hidden="true">
                  {name.charAt(0).toUpperCase()}
                </div>
                <div className={styles.contactInfo}>
                  <span className={styles.contactName}>{name}</span>
                  <a className={styles.contactNumber} href={`tel:${number}`}>
                    {number}
                  </a>
                </div>
                <button
                  aria-label={`Видалити контакт ${name}`}
                  className={styles.deleteButton}
                  disabled={isLoading}
                  onClick={() => dispatch(deleteContact(id))}
                  type="button"
                >
                  Видалити
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
};

ContactsPage.propTypes = {};

import{R as c,j as a,r as t}from"./booking-B07e-FYL.js";import{s as r,B as z,F as d}from"./common-Cy7y4Z_-.js";import{a as l}from"./supabase-BGDxyj0x.js";import{L as w}from"./legal-CDJV3qBU.js";import{B as y,T as p}from"./legal-2nAaVWwv.js";const u=`<!-- Źródło: detaildesk-dokumenty-prawne.md. [NIP] i [DATA PUBLIKACJI] do uzupełnienia. Wersja: legal.js → TERMS_VERSION -->
## Polityka prywatności DetailDesk

Obowiązuje od [DATA PUBLIKACJI].

### 1. Kto jest administratorem

Administratorem danych Studiów i osób korzystających z Kont jest Tomasz Szkutnik, Arcelin 16B, 09-100 Płońsk, NIP [NIP], e-mail: arccardetailing@gmail.com.

Dane klientów studiów, np. osoby rezerwującej wizytę, administruje **studio**, u którego odbywa się wizyta. DetailDesk przetwarza je wyłącznie na zlecenie studia. W sprawie tych danych należy kontaktować się ze studiem.

### 2. Jakie dane, w jakim celu i na jakiej podstawie

| Cel | Dane | Podstawa (RODO) | Jak długo |
| --- | --- | --- | --- |
| Założenie i prowadzenie Konta, świadczenie usługi | imię, nazwisko, e-mail, telefon, nazwa studia, adres, logo | art. 6 ust. 1 lit. b – umowa | do końca umowy + 30 dni |
| Faktury i rozliczenia | nazwa firmy, NIP, adres, kwoty, historia płatności | art. 6 ust. 1 lit. c – obowiązek prawny | 5 lat od końca roku podatkowego |
| Kontakt, zgłoszenia i uwagi przesłane przez aplikację | e-mail, treść wiadomości | art. 6 ust. 1 lit. f – uzasadniony interes | do 2 lat od zakończenia sprawy |
| Bezpieczeństwo i dochodzenie roszczeń | logi logowania, adres IP | art. 6 ust. 1 lit. f – uzasadniony interes | do przedawnienia roszczeń |

Podanie danych jest dobrowolne, ale bez nich nie da się założyć Konta ani wystawić faktury.

### 3. Komu przekazujemy dane

Korzystamy z zaufanych dostawców, którzy przetwarzają dane w naszym imieniu:

- **Supabase** – baza danych, logowanie i przechowywanie zdjęć; serwery w UE (Irlandia),
- **Resend** – wysyłka e-maili,
- **GitHub Pages** – hosting strony internetowej,
- **OVH** – domena i DNS,
- dostawcy powiadomień push w przeglądarkach (Apple, Google, Mozilla, Microsoft) – tylko gdy włączysz powiadomienia,
- partner, który polecił studio – nazwa studia i status abonamentu, w celu rozliczenia prowizji,
- biuro rachunkowe, jeśli z niego korzystamy, oraz organy państwowe, gdy wymagają tego przepisy (np. KSeF).

Część dostawców ma siedzibę w USA. Przekazanie danych odbywa się na podstawie decyzji Komisji Europejskiej (EU-US Data Privacy Framework) lub standardowych klauzul umownych.

Nie sprzedajemy danych i nie wykorzystujemy danych klientów studiów do własnych celów.

### 4. Twoje prawa

Masz prawo do dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przeniesienia oraz do sprzeciwu wobec przetwarzania na podstawie uzasadnionego interesu. Napisz na arccardetailing@gmail.com – odpowiemy w ciągu miesiąca.

Możesz też złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa).

### 5. Cookies i pamięć przeglądarki

Aplikacja korzysta wyłącznie z niezbędnych plików cookies i pamięci przeglądarki (localStorage), żeby utrzymać zalogowanie i zapamiętać ustawienia. Nie używamy cookies reklamowych ani śledzących. Możesz je usunąć w ustawieniach przeglądarki, ale wtedy zostaniesz wylogowany.

### 6. Bezpieczeństwo

Połączenie jest szyfrowane (HTTPS). Dane każdego studia są oddzielone od danych innych studiów. Dostęp do danych klientów studia ma tylko to studio.

### 7. Zmiany

O istotnych zmianach Polityki poinformujemy e-mailem lub komunikatem w aplikacji.
`;function m(){return a.jsxs("div",{className:"c-page",children:[a.jsx("header",{className:"c-header",children:a.jsx("a",{className:"c-brand",href:"/","aria-label":"DetailDesk – strona główna",children:a.jsx(y,{height:28})})}),a.jsxs("main",{className:"prose",children:[a.jsx(w,{md:u}),a.jsxs("p",{className:"muted small",children:["Wersja dokumentu: ",p]})]}),a.jsx(d,{platform:!0})]})}const i=({v:n,label:o})=>n?a.jsx("b",{children:n}):a.jsxs("mark",{className:"todo",children:["[",o," – uzupełnij w Ustawieniach]"]});function h(){const[n,o]=t.useState(null);t.useEffect(()=>{l({action:"config",...r()?{s:r()}:{}}).then(s=>o({...s.config.studio,...s.studio,...s.studio.contact||{},name:s.studio.name})).catch(()=>o({}))},[]);const e=n||{};return a.jsxs("div",{className:"c-page",children:[a.jsx("header",{className:"c-header",children:a.jsx(z,{studio:e})}),a.jsxs("main",{className:"prose",children:[a.jsx("h1",{children:"Polityka prywatności"}),a.jsx("p",{className:"muted small",children:"Obowiązuje od 27 listopada 2026 r."}),a.jsx("h2",{children:"1. Administrator danych"}),a.jsxs("p",{children:["Administratorem Twoich danych osobowych jest ",a.jsx(i,{v:e.company,label:"pełna nazwa firmy"}),", NIP: ",a.jsx(i,{v:e.nip,label:"NIP"}),", adres:"," ",a.jsx(i,{v:e.address,label:"adres"}),". Kontakt w sprawie danych: e-mail ",a.jsx(i,{v:e.email,label:"e-mail"}),", tel. ",a.jsx(i,{v:e.phone,label:"telefon"}),"."]}),a.jsx("h2",{children:"2. Jakie dane zbieramy"}),a.jsx("p",{children:"Imię, numer telefonu, adres e-mail, markę i model samochodu, a w trakcie realizacji usługi także numer rejestracyjny, przebieg, opis stanu pojazdu, zdjęcia pojazdu i podpis na protokole przyjęcia."}),a.jsx("h2",{children:"3. Cel i podstawa przetwarzania"}),a.jsxs("ul",{children:[a.jsx("li",{children:"obsługa zapytania i przygotowanie wyceny, ustalenie terminu – art. 6 ust. 1 lit. b RODO (działania przed zawarciem umowy) oraz Twoja zgoda (art. 6 ust. 1 lit. a);"}),a.jsx("li",{children:"realizacja usługi, protokół przyjęcia pojazdu, informowanie o postępie prac i odbiorze – art. 6 ust. 1 lit. b RODO;"}),a.jsx("li",{children:"wystawienie dokumentów księgowych i ich przechowywanie – art. 6 ust. 1 lit. c RODO;"}),a.jsx("li",{children:"przypomnienia o wizycie i serwisie powłoki oraz ewentualne dochodzenie roszczeń – prawnie uzasadniony interes administratora (art. 6 ust. 1 lit. f RODO)."})]}),a.jsx("h2",{children:"4. Odbiorcy danych"}),a.jsx("p",{children:"Dane przechowujemy w usłudze Supabase (serwery w UE – Frankfurt), wiadomości e-mail wysyłamy przez Resend. Podmioty te działają na nasze zlecenie jako podmioty przetwarzające. Strona jest hostowana w GitHub Pages. Nie sprzedajemy danych i nie przekazujemy ich innym podmiotom poza przypadkami wymaganymi prawem."}),a.jsx("h2",{children:"5. Okres przechowywania"}),a.jsx("p",{children:"Dane z zapytania, które nie zakończyło się zleceniem – do 12 miesięcy. Dane zleceń – przez okres wymagany przepisami podatkowymi (5 lat od końca roku) oraz do czasu przedawnienia roszczeń. Zdjęcia pojazdu – do 3 lat od realizacji usługi, chyba że wcześniej poprosisz o ich usunięcie."}),a.jsx("h2",{children:"6. Twoje prawa"}),a.jsx("p",{children:"Masz prawo dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przenoszenia, sprzeciwu oraz cofnięcia zgody w dowolnym momencie (bez wpływu na zgodność z prawem przetwarzania przed jej cofnięciem). Masz też prawo wnieść skargę do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa)."}),a.jsx("h2",{children:"7. Dobrowolność"}),a.jsx("p",{children:"Podanie danych jest dobrowolne, ale niezbędne do obsługi zapytania i wykonania usługi."}),a.jsx("h2",{children:"8. Strona zlecenia i pliki cookies"}),a.jsx("p",{children:"Link do strony zlecenia jest unikalny i trudny do odgadnięcia – nie udostępniaj go osobom trzecim. Strona nie używa plików cookies marketingowych ani narzędzi analitycznych; czcionki są ładowane z naszego serwera."})]}),a.jsx(d,{studio:e})]})}c.createRoot(document.getElementById("root")).render(r()?a.jsx(h,{}):a.jsx(m,{}));

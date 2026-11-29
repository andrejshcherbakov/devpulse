export const SUPPORTED_LOCALES = ['en', 'pl'] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];

interface DashboardCopy {
  pageTitles: {
    dashboard: string;
    projects: string;
    sessions: string;
    earnings: string;
    settings: string;
    fallback: string;
  };
  searchPlaceholder: string;
  docs: string;
  languageSelectorLabel: string;
}

export const POLISH_TRANSLATIONS: Record<string, string> = {
  Dashboard: 'Panel główny',
  Projects: 'Projekty',
  Sessions: 'Sesje',
  Earnings: 'Zarobki',
  Settings: 'Ustawienia',
  'Search everything…': 'Wyszukaj…',
  Docs: 'Dokumentacja',
  'Docs and resources': 'Dokumentacja i materiały',
  'Interface language': 'Język interfejsu',
  'Main navigation': 'Główna nawigacja',
  'Expand sidebar': 'Rozwiń panel boczny',
  'Collapse sidebar': 'Zwiń panel boczny',
  'Your profile': 'Twój profil',
  'Sign out': 'Wyloguj się',
  'Navigation Menu': 'Menu nawigacji',
  'Type a command or search...': 'Wpisz polecenie lub wyszukaj...',
  'No results found.': 'Nie znaleziono wyników.',
  Pages: 'Strony',
  External: 'Zewnętrzne',
  Today: 'Dzisiaj',
  'Coding now': 'Kodowanie teraz',
  Momentum: 'Postęp',
  'The headline movement in your current period.': 'Najważniejsze zmiany w wybranym okresie.',
  Patterns: 'Wzorce',
  'Where consistency, tools and attention accumulate over time.':
    'Jak z czasem rozkładają się regularność, narzędzia i uwaga.',
  Operations: 'Operacje',
  'Recent work and the systems quietly keeping it in motion.':
    'Ostatnia praca i systemy, które ją obsługują.',
  'Active time': 'Czas aktywny',
  'Focus score': 'Poziom skupienia',
  'Total sessions': 'Liczba sesji',
  'Top language': 'Główny język',
  Comparison: 'Porównanie',
  'About period comparison': 'Informacje o porównaniu okresów',
  'Compares the selected range with the immediately preceding range of the same duration. An increase is a difference, not automatically an improvement.':
    'Porównuje wybrany zakres z bezpośrednio poprzednim zakresem o tej samej długości. Wzrost oznacza różnicę, a nie automatycznie poprawę.',
  Activity: 'Aktywność',
  'Active coding time by day': 'Aktywny czas programowania według dni',
  'About activity chart': 'Informacje o wykresie aktywności',
  'Shows active session time grouped by the local date on which each session started. Sessions crossing midnight are not split between days.':
    'Pokazuje aktywny czas sesji według lokalnej daty ich rozpoczęcia. Sesje przechodzące przez północ nie są dzielone między dni.',
  Export: 'Eksportuj',
  'Exporting…': 'Eksportowanie…',
  'Loading activity…': 'Ładowanie aktywności…',
  'No activity recorded for this period': 'Brak aktywności w tym okresie',
  'Activity heatmap': 'Mapa aktywności',
  'About activity heatmap': 'Informacje o mapie aktywności',
  'Shows active time by calendar day. Any day with recorded activity counts toward a streak; colour levels represent under 1, 1–2, 2–4 and at least 4 hours.':
    'Pokazuje aktywny czas według dni kalendarzowych. Każdy dzień z aktywnością przedłuża serię, a poziomy koloru oznaczają mniej niż 1, 1–2, 2–4 oraz co najmniej 4 godziny.',
  'Daily coding intensity': 'Dzienna intensywność programowania',
  'Current streak:': 'Aktualna seria:',
  'Longest:': 'Najdłuższa:',
  Less: 'Mniej',
  More: 'Więcej',
  Branches: 'Gałęzie',
  'About branches': 'Informacje o gałęziach',
  'Shows up to ten Git branches ranked by active time from sessions recorded on each branch. A branch is not necessarily one task.':
    'Pokazuje maksymalnie dziesięć gałęzi Git według aktywnego czasu sesji zapisanych na każdej gałęzi. Gałąź nie musi odpowiadać jednemu zadaniu.',
  Branch: 'Gałąź',
  'Where you spent time': 'Gdzie spędzono czas',
  'Active Time': 'Czas aktywny',
  'No branches': 'Brak gałęzi',
  Languages: 'Języki',
  'Programming languages': 'Języki programowania',
  'Language footprint': 'Udział języków',
  'About language footprint': 'Informacje o udziale języków',
  'Shows the share of tracked active time by the language of the active VS Code document. It measures time, not repository size or lines of code, and currently uses all tracked time.':
    'Pokazuje udział zarejestrowanego czasu aktywnego według języka aktywnego dokumentu VS Code. Mierzy czas, a nie rozmiar repozytorium ani liczbę linii, i obecnie obejmuje cały zarejestrowany okres.',
  'Share of all tracked active time by language':
    'Udział całego zarejestrowanego czasu aktywnego według języka',
  'No language activity yet': 'Brak danych o językach',
  'Workspace mix': 'Struktura obszaru roboczego',
  'Languages and branches at a glance': 'Podsumowanie języków i gałęzi',
  'No branch activity yet': 'Brak aktywności w gałęziach',
  'Hot files': 'Najczęściej używane pliki',
  'About hot files': 'Informacje o najczęściej używanych plikach',
  'Ranks up to five files and folders by editor-attributed time. Time between active events is assigned to the open file and each interval is capped at five minutes.':
    'Pokazuje maksymalnie pięć plików i folderów według czasu przypisanego przez edytor. Czas między aktywnymi zdarzeniami trafia do otwartego pliku, a pojedynczy przedział jest ograniczony do pięciu minut.',
  'Top files': 'Najważniejsze pliki',
  'Top folders': 'Najważniejsze foldery',
  'Project root': 'Katalog główny projektu',
  'Loading file activity…': 'Ładowanie aktywności plików…',
  'No file activity yet': 'Brak aktywności plików',
  'Recent sessions': 'Ostatnie sesje',
  'About recent sessions': 'Informacje o ostatnich sesjach',
  'Shows the five latest tracked sessions. The project filter applies, but the dashboard time-range filter does not. Focus is hidden for sessions shorter than five minutes.':
    'Pokazuje pięć ostatnich zarejestrowanych sesji. Filtr projektu działa, ale filtr zakresu czasu panelu nie. Poziom skupienia jest ukryty dla sesji krótszych niż pięć minut.',
  'Your latest tracked activity': 'Ostatnia zarejestrowana aktywność',
  Time: 'Czas',
  Language: 'Język',
  'Active / focus': 'Aktywność / skupienie',
  'Could not load sessions': 'Nie udało się załadować sesji',
  'No sessions yet': 'Brak sesji',
  'Terminal activity': 'Aktywność terminala',
  'About terminal activity': 'Informacje o aktywności terminala',
  'Groups sanitised terminal commands and VS Code tasks by command and category. Command output is not collected, and commands without a known exit code are not counted as failures.':
    'Grupuje oczyszczone polecenia terminala i zadania VS Code według polecenia oraz kategorii. Wynik terminala nie jest zbierany, a polecenia bez znanego kodu zakończenia nie są liczone jako nieudane.',
  Command: 'Polecenie',
  Runs: 'Uruchomienia',
  Success: 'Powodzenie',
  All: 'Wszystkie',
  Loading: 'Ładowanie',
  'AI Worklog': 'Raport AI',
  'About AI Worklog': 'Informacje o raporcie AI',
  'Generates a draft from tracked projects, branches, commits, command results and sanitised paths for its own selected date range. The result can be incomplete or inaccurate and should be reviewed.':
    'Tworzy wersję roboczą na podstawie zarejestrowanych projektów, gałęzi, commitów, wyników poleceń i oczyszczonych ścieżek dla osobno wybranego zakresu dat. Wynik może być niepełny lub niedokładny i wymaga sprawdzenia.',
  Generate: 'Generuj',
  'Start over': 'Zacznij od nowa',
  Copied: 'Skopiowano',
  'Copy all': 'Kopiuj wszystko',
  'Report format': 'Format raportu',
  'All projects': 'Wszystkie projekty',
  'Workspace library': 'Biblioteka projektów',
  'Search projects by name...': 'Szukaj projektu według nazwy...',
  'Total projects:': 'Liczba projektów:',
  'Loading repositories…': 'Ładowanie repozytoriów…',
  'Failed to load projects': 'Nie udało się załadować projektów',
  'Unknown error': 'Nieznany błąd',
  'No projects found': 'Nie znaleziono projektów',
  'Local repository': 'Repozytorium lokalne',
  'Last active': 'Ostatnia aktywność',
  Never: 'Nigdy',
  'Project profile': 'Profil projektu',
  Commits: 'Commity',
  Commands: 'Polecenia',
  'No language data yet': 'Brak danych o językach',
  'No branch data yet': 'Brak danych o gałęziach',
  'Recent Sessions': 'Ostatnie sesje',
  'Total time': 'Łączny czas',
  'Avg focus': 'Średnie skupienie',
  'Active projects': 'Aktywne projekty',
  'Session detail': 'Szczegóły sesji',
  'Unknown project': 'Nieznany projekt',
  'Idle time': 'Czas bezczynności',
  'Focus Score': 'Poziom skupienia',
  Context: 'Kontekst',
  'Where and when this session happened': 'Gdzie i kiedy odbyła się sesja',
  Project: 'Projekt',
  Started: 'Rozpoczęto',
  Status: 'Status',
  Duration: 'Czas trwania',
  Exit: 'Kod zakończenia',
  'No commands recorded': 'Brak zarejestrowanych poleceń',
  'Workspace controls': 'Ustawienia obszaru roboczego',
  'Manage your account and preferences': 'Zarządzaj kontem i preferencjami',
  Preferences: 'Preferencje',
  Timezone: 'Strefa czasowa',
  'AI provider': 'Dostawca AI',
  'Onboarding tour': 'Prezentacja funkcji',
  'API Keys': 'Klucze API',
  'Extension Keys': 'Klucze rozszerzenia',
  'Integration Keys': 'Klucze integracji',
  'Loading keys…': 'Ładowanie kluczy…',
  'Failed to load API keys.': 'Nie udało się załadować kluczy API.',
  Name: 'Nazwa',
  Device: 'Urządzenie',
  Created: 'Utworzono',
  Actions: 'Akcje',
  'Never used': 'Nigdy nie użyto',
  'Rate configuration': 'Konfiguracja stawki',
  Type: 'Typ',
  'Hourly rate': 'Stawka godzinowa',
  'Monthly rate': 'Stawka miesięczna',
  Currency: 'Waluta',
  Provider: 'Dostawca',
  Model: 'Model',
  'Base URL': 'Bazowy URL',
  'API key': 'Klucz API',
  Save: 'Zapisz',
  Remove: 'Usuń',
  Close: 'Zamknij',
  Copy: 'Kopiuj',
  Cancel: 'Anuluj',
  Delete: 'Usuń',
  'Loading…': 'Ładowanie…',
  'Personal workspace': 'Osobisty obszar roboczy',
  'Your work,': 'Twoja praca,',
  'in motion.': 'w ruchu.',
  'Current signal': 'Aktualny sygnał',
  'About current signal': 'Informacje o aktualnym sygnale',
  'Shows the latest active VS Code session known to the backend. A signal older than five minutes is treated as stale, so this is not proof that someone is typing right now.':
    'Pokazuje ostatnią aktywną sesję VS Code znaną serwerowi. Sygnał starszy niż pięć minut jest uznawany za nieaktualny, dlatego nie oznacza to, że użytkownik właśnie pisze kod.',
  'No tracker signal yet': 'Brak sygnału z rozszerzenia',
  'Start DevPulse in VS Code to begin tracking.':
    'Uruchom DevPulse w VS Code, aby rozpocząć rejestrowanie.',
  'Tracker session stopped': 'Sesja rozszerzenia została zatrzymana',
  'Open DevPulse in VS Code for the exact local reason.':
    'Otwórz DevPulse w VS Code, aby sprawdzić dokładny powód.',
  'Tracker signal is stale': 'Sygnał rozszerzenia jest nieaktualny',
  'Check the DevPulse status in VS Code.': 'Sprawdź status DevPulse w VS Code.',
  'Checking tracker…': 'Sprawdzanie rozszerzenia…',
  'Reading the latest activity signal.': 'Odczytywanie ostatniego sygnału aktywności.',
  'No live project': 'Brak aktywnego projektu',
  Session: 'Sesja',
  Perspective: 'Zakres danych',
  'Shape every insight with one shared filter.': 'Ustaw wspólny filtr dla wszystkich danych.',
  Filters: 'Filtry',
  'Choose a project and time range for the dashboard.':
    'Wybierz projekt i zakres czasu dla panelu.',
  'Confirmed idle periods are excluded automatically':
    'Potwierdzone okresy bezczynności są automatycznie pomijane',
  'About active time': 'Informacje o czasie aktywnym',
  'The sum of active seconds from matching sessions. Confirmed idle and paused periods are excluded, but work outside VS Code is not measured.':
    'Suma aktywnych sekund z pasujących sesji. Potwierdzone okresy bezczynności i wstrzymania są pomijane, ale praca poza VS Code nie jest mierzona.',
  'A weighted session average based on active versus idle time, with a limited penalty for failed test, build, lint and task runs. It is not a productivity score.':
    'Średnia ważona sesji obliczana na podstawie czasu aktywnego i bezczynności, z ograniczoną karą za nieudane testy, buildy, lint i zadania. Nie jest to ocena produktywności.',
  'The number of tracked work sessions that started in the selected period. A session is not the same as a task.':
    'Liczba zarejestrowanych sesji pracy rozpoczętych w wybranym okresie. Sesja nie jest tym samym co zadanie.',
  'The primary session language with the most active time in the selected period. It does not describe the repository size or number of files.':
    'Główny język sesji z największym czasem aktywnym w wybranym okresie. Nie opisuje rozmiaru repozytorium ani liczby plików.',
  average: 'średnia',
  'this period': 'w tym okresie',
  'most active': 'najczęściej używany',
  idle: 'bezczynność',
  'Commands and tasks you ran': 'Uruchomione polecenia i zadania',
  Tests: 'Testy',
  Builds: 'Buildy',
  Install: 'Instalacja',
  Avg: 'Średnia',
  'No terminal commands tracked yet': 'Nie zarejestrowano jeszcze poleceń terminala',
  'The files and folders that held your active editor time':
    'Pliki i foldery, w których spędzono aktywny czas',
  'file-attributed time': 'czas przypisany do plików',
  'File-level time appears after the VS Code extension reports an active editor.':
    'Czas dla plików pojawi się, gdy rozszerzenie VS Code zgłosi aktywny edytor.',
  'DevPulse attributes the interval between active VS Code events to the file open in the editor. Idle periods are excluded and each uninterrupted interval is capped at five minutes. Percentages use file-attributed time, so the total can be lower than your overall session time. Paths are relative to the workspace; file contents are never read or uploaded.':
    'DevPulse przypisuje odstęp między aktywnymi zdarzeniami VS Code do pliku otwartego w edytorze. Okresy bezczynności są pomijane, a każdy ciągły przedział jest ograniczony do pięciu minut. Procenty odnoszą się do czasu przypisanego do plików, dlatego suma może być mniejsza od całego czasu sesji. Ścieżki są względne wobec projektu, a zawartość plików nigdy nie jest odczytywana ani wysyłana.',
  'Loading breakdown…': 'Ładowanie podziału…',
  'All repositories tracked by your workspace and VS Code extension.':
    'Wszystkie repozytoria rejestrowane w obszarze roboczym przez rozszerzenie VS Code.',
  'Make sure your VS Code extension is active and tracking your workspace.':
    'Sprawdź, czy rozszerzenie VS Code jest aktywne i rejestruje ten projekt.',
  'Clear search query': 'Wyczyść wyszukiwanie',
  'Activity timeline': 'Oś aktywności',
  'Detailed log of your tracked development activity and focus metrics':
    'Szczegółowa historia zarejestrowanej aktywności i poziomu skupienia',
  'Search by project or branch...': 'Szukaj według projektu lub gałęzi...',
  'Showing:': 'Wyświetlono:',
  'Start Time': 'Czas rozpoczęcia',
  Focus: 'Skupienie',
  'Loading session history…': 'Ładowanie historii sesji…',
  'Failed to load sessions': 'Nie udało się załadować sesji',
  'No sessions recorded yet.': 'Nie zarejestrowano jeszcze żadnej sesji.',
  'Make sure your VS Code extension is running to track your activity.':
    'Sprawdź, czy rozszerzenie VS Code działa i rejestruje aktywność.',
  'No sessions match your search filters.': 'Żadna sesja nie pasuje do wybranych filtrów.',
  'Reset filters': 'Wyczyść filtry',
  'Used for calculating daily active coding sessions and metrics':
    'Używana do obliczania dziennych sesji i statystyk',
  'Required to generate AI worklogs. OpenRouter, OpenAI or any OpenAI-compatible API.':
    'Wymagane do generowania raportów AI. Możesz użyć OpenRouter, OpenAI lub zgodnego API.',
  'Replay the guided tour of every page, starting from the dashboard':
    'Uruchom ponownie prezentację funkcji, zaczynając od panelu głównego',
  'Welcome back': 'Witaj ponownie',
  'Enter your credentials to access your account.': 'Wpisz dane, aby zalogować się na konto.',
  Password: 'Hasło',
  'Forgot?': 'Nie pamiętasz?',
  'Sign in': 'Zaloguj się',
  "Don't have an account?": 'Nie masz konta?',
  'Create one': 'Utwórz konto',
  'Create account': 'Utwórz konto',
  'Enter your details to create an account': 'Wpisz dane, aby utworzyć konto',
  Username: 'Nazwa użytkownika',
  Continue: 'Dalej',
  'Already have an account?': 'Masz już konto?',
  'Log in': 'Zaloguj się',
  'Email verification': 'Weryfikacja adresu e-mail',
  'Enter the 6-digit code sent to your email': 'Wpisz 6-cyfrowy kod wysłany na e-mail',
  'Verification code': 'Kod weryfikacyjny',
  'Verify & create': 'Zweryfikuj i utwórz konto',
  "Didn't receive the email?": 'Nie otrzymałeś wiadomości?',
  'Resend code': 'Wyślij kod ponownie',
  'Workflow analytics': 'Analiza pracy',
  'Export activity data to CSV': 'Eksportuj dane aktywności do CSV',
  'Activity chart': 'Wykres aktywności',
  'vs previous period of the same length': 'w porównaniu z poprzednim okresem tej samej długości',
  'A baseline is taking shape': 'Powstaje punkt odniesienia',
  'Keep tracking activity and this space will compare your next complete period.':
    'Kontynuuj rejestrowanie aktywności, aby porównać następny pełny okres.',
  changed: 'zmiana',
  'no change': 'bez zmian',
  'Daily log': 'Raport dzienny',
  Standup: 'Stand-up',
  'Client report': 'Raport dla klienta',
  'The report groups activity into Git branch tasks and uses recent branch history, observed commits, command results and sanitised relative file paths to explain the purpose and progress of the work. File contents and source-code diffs are never sent to your configured AI provider.':
    'Raport grupuje aktywność według zadań z gałęzi Git. Korzysta z historii gałęzi, commitów, wyników poleceń i oczyszczonych względnych ścieżek plików, aby opisać cel i postęp pracy. Zawartość plików i różnice w kodzie źródłowym nie są wysyłane do wybranego dostawcy AI.',
  Stop: 'Zatrzymaj',
  'Could not prepare the worklog': 'Nie udało się przygotować raportu',
  'Open full report': 'Otwórz pełny raport',
  'Manage API keys for VS Code and external integrations':
    'Zarządzaj kluczami API dla VS Code i integracji zewnętrznych',
  'API docs': 'Dokumentacja API',
  'Create Key': 'Utwórz klucz',
  'Create an API key to track your metrics from VS Code or connect external integrations.':
    'Utwórz klucz API, aby przesyłać dane z VS Code lub podłączyć zewnętrzną integrację.',
  'Write-only keys for uploading telemetry from the VS Code extension.':
    'Klucze tylko do zapisu, używane przez rozszerzenie VS Code do wysyłania telemetrii.',
  'Read-only keys for external systems using the documented analytics API.':
    'Klucze tylko do odczytu dla zewnętrznych systemów korzystających z opisanego API analitycznego.',
  Used: 'Użyto',
  Revoke: 'Unieważnij',
  'Your technology stack': 'Używane technologie',
  'No data': 'Brak danych',
  'no activity': 'brak aktywności',
  pinned: 'przypięto',
  day: 'dzień',
  days: 'dni',
  'AI-assisted activity': 'Aktywność wspomagana przez AI',
  'More information': 'Więcej informacji',
  'About AI-assisted activity': 'Informacje o aktywności wspomaganej przez AI',
  'About compared sessions': 'Informacje o porównywanych sesjach',
  'About committed changes per active hour':
    'Informacje o zapisanych zmianach na aktywną godzinę',
  'About comparison requirements': 'Informacje o warunkach porównania',
  'DevPulse estimates AI use from likely AI-assisted insertions and recognised AI terminal commands. One detected interaction marks the whole session as AI-assisted. Inserted code is never sent.':
    'DevPulse szacuje użycie AI na podstawie prawdopodobnych wstawek wspomaganych przez AI i rozpoznanych poleceń terminala. Jedna wykryta interakcja oznacza całą sesję jako wspomaganą przez AI. Wstawiony kod nie jest wysyłany.',
  'The comparison could not be loaded for the selected period.':
    'Nie udało się załadować porównania dla wybranego okresu.',
  'Waiting for data': 'Oczekiwanie na dane',
  'Comparison ready': 'Porównanie gotowe',
  'Collecting data': 'Zbieranie danych',
  'Shows how much activity included detected AI use and compares committed line changes per active hour.':
    'Pokazuje czas aktywności z wykrytym użyciem AI i porównuje zapisane zmiany na aktywną godzinę.',
  'No AI-assisted activity was detected in the selected period.':
    'W wybranym okresie nie wykryto aktywności wspomaganej przez AI.',
  'This is an experimental workflow estimate, not a score of code quality or developer performance. A comparison needs at least':
    'To eksperymentalne przybliżenie przebiegu pracy, a nie ocena jakości kodu ani programisty. Porównanie wymaga co najmniej',
  ' activity and the same amount without detected AI use.':
    ' aktywności oraz tyle samo czasu bez wykrytego użycia AI.',
  'AI-assisted time': 'Czas z pomocą AI',
  'Other active time': 'Pozostały czas aktywny',
  'Detected interactions': 'Wykryte interakcje',
  'Compared sessions': 'Porównane sesje',
  'Total active time from sessions with at least one detected AI interaction. It does not mean AI was used for the entire session.':
    'Łączny czas aktywny sesji z co najmniej jedną wykrytą interakcją AI. Nie oznacza to, że AI było używane przez całą sesję.',
  'Active time from sessions without a detected AI interaction. AI used outside VS Code or not recognised by DevPulse may still be included.':
    'Czas aktywny sesji bez wykrytej interakcji AI. Może obejmować użycie AI poza VS Code lub w sposób nierozpoznany przez DevPulse.',
  'Estimated AI signals detected by the extension, not the exact number of prompts sent to an AI model.':
    'Szacowana liczba sygnałów AI wykrytych przez rozszerzenie, a nie dokładna liczba zapytań wysłanych do modelu.',
  'The number of sessions with detected AI activity and sessions without it. One detected interaction marks the whole session as AI-assisted.':
    'Liczba sesji z wykrytą aktywnością AI oraz sesji bez niej. Jedna wykryta interakcja oznacza całą sesję jako wspomaganą przez AI.',
  'Estimated throughput change': 'Szacowana zmiana tempa',
  'Estimated time saved': 'Szacowany zaoszczędzony czas',
  'Committed changes / active hour': 'Zapisane zmiany / aktywna godzina',
  'The percentage difference between committed line changes per active hour in both groups. It does not measure code quality.':
    'Procentowa różnica między liczbą zapisanych zmian w liniach na aktywną godzinę w obu grupach. Nie mierzy jakości kodu.',
  'An approximation based on committed line-change rates. It is not a direct measurement of time saved by AI.':
    'Przybliżenie oparte na tempie zmian zapisanych w commitach. Nie jest to bezpośredni pomiar czasu zaoszczędzonego dzięki AI.',
  'Added and deleted lines from observed commits divided by active hours in each group.':
    'Suma dodanych i usuniętych linii z wykrytych commitów podzielona przez aktywne godziny w każdej grupie.',
  'Comparison requirements': 'Warunki porównania',
  'A comparison needs at least one hour of active time in each group and committed line changes in the group without detected AI.':
    'Porównanie wymaga co najmniej jednej godziny aktywnego czasu w każdej grupie oraz zapisanych zmian w grupie bez wykrytego AI.',
  'DevPulse needs enough active time in both groups before comparing committed changes per hour.':
    'DevPulse potrzebuje wystarczającej ilości aktywnego czasu w obu grupach przed porównaniem zmian na godzinę.',
  'Activity without detected AI': 'Aktywność bez wykrytego AI',
  'The active-time requirement is met. DevPulse is waiting for committed line changes in activity without detected AI before it can calculate a comparison.':
    'Warunek aktywnego czasu został spełniony. DevPulse czeka na zapisane zmiany z okresu bez wykrytego AI.',
  'Activity samples are temporarily unavailable. Refresh after the analytics service has been updated.':
    'Próbki aktywności są tymczasowo niedostępne. Odśwież dane po aktualizacji usługi analitycznej.',
  'Use a supported AI coding tool while editing to start building an AI-assisted sample.':
    'Użyj obsługiwanego narzędzia AI podczas edycji, aby rozpocząć zbieranie próbki.',
  'Loading project details…': 'Ładowanie szczegółów projektu…',
  'Project not found': 'Nie znaleziono projektu',
  'The project may have been deleted.': 'Projekt mógł zostać usunięty.',
  'Value of focus': 'Wartość skupienia',
  'Set your rate and see how much your focus is worth':
    'Ustaw stawkę i sprawdź wartość aktywnego czasu',
  'An unknown error occurred': 'Wystąpił nieznany błąd',
  'Select timezone': 'Wybierz strefę czasową',
  Back: 'Wstecz',
  'Loading session…': 'Ładowanie sesji…',
  'Session not found': 'Nie znaleziono sesji',
  'Back to sessions': 'Wróć do sesji',
  'this session': 'ta sesja',
  'Time spent per language in this session': 'Czas języków w tej sesji',
  'Commands you ran in this session': 'Polecenia uruchomione w tej sesji',
  'Are you sure?': 'Czy na pewno?',
  'This will permanently revoke the API key. Any integrations using it will stop working immediately.':
    'Klucz API zostanie trwale unieważniony. Integracje, które go używają, natychmiast przestaną działać.',
  'Revoking…': 'Unieważnianie…',
  'Select rate type': 'Wybierz typ stawki',
  Hourly: 'Godzinowa',
  Monthly: 'Miesięczna',
  'Select currency': 'Wybierz walutę',
  'Pipeline Health & Ingestion': 'Stan przesyłania i przetwarzania danych',
  'About pipeline health': 'Informacje o stanie systemu',
  'A lightweight status check for recent telemetry, the BullMQ queue, database query latency and AI-provider configuration. It is not full infrastructure monitoring.':
    'Podstawowa kontrola ostatniej telemetrii, kolejki BullMQ, opóźnienia zapytań do bazy i konfiguracji dostawcy AI. Nie jest to pełny monitoring infrastruktury.',
  'Real-time status of telemetry collectors and worker queues':
    'Bieżący stan odbioru telemetrii i kolejek zadań',
  Degraded: 'Ograniczone działanie',
  'All Systems Operational': 'Wszystkie systemy działają',
  'Some Services Idle': 'Część usług jest bezczynna',
  Saved: 'Zapisano',
  Waiting: 'Oczekiwanie',
  'Generation failed': 'Generowanie nie powiodło się',
  'Create API key': 'Utwórz klucz API',
  'Key type': 'Typ klucza',
  Extension: 'Rozszerzenie',
  'Upload telemetry from VS Code': 'Wysyłanie telemetrii z VS Code',
  Integration: 'Integracja',
  'Read analytics from external systems': 'Odczyt analityki przez systemy zewnętrzne',
  'Device label (optional)': 'Nazwa urządzenia (opcjonalnie)',
  'e.g. Work Laptop': 'np. Laptop służbowy',
  'Create key': 'Utwórz klucz',
  'Your new API key': 'Twój nowy klucz API',
  "Copy it now — it won't be shown again.": 'Skopiuj go teraz. Nie zostanie ponownie wyświetlony.',
  Done: 'Gotowe',
  'Public Reference': 'Publiczna dokumentacja',
  'API Reference': 'Dokumentacja API',
  Location: 'Miejsce',
  Description: 'Opis',
  Next: 'Dalej',
  Skip: 'Pomiń',
  Navigation: 'Nawigacja',
  'Move between the dashboard, projects, sessions, earnings and settings.':
    'Przechodź między panelem głównym, projektami, sesjami, zarobkami i ustawieniami.',
  'Time range': 'Zakres czasu',
  'Pick a period. Every number and chart on this page updates to match.':
    'Wybierz okres. Wszystkie wartości i wykresy na stronie zostaną odpowiednio zaktualizowane.',
  'Period summary': 'Podsumowanie okresu',
  'Active time, focus score, number of sessions and your most-used language.':
    'Czas aktywny, poziom skupienia, liczba sesji i najczęściej używany język.',
  'System status': 'Stan systemu',
  'Monitor your workspace health: tracked sessions, VS Code extension status, and data sync.':
    'Sprawdzaj zarejestrowane sesje, stan rozszerzenia VS Code i synchronizację danych.',
  'See how much activity included detected AI use. Throughput estimates appear only after enough AI-assisted and other activity has been collected.':
    'Sprawdź, ile aktywności zawierało wykryte użycie AI. Porównanie pojawi się po zebraniu wystarczającej ilości danych w obu grupach.',
  'Period comparison': 'Porównanie okresów',
  'Compare your current productivity with the previous period to see your progress.':
    'Porównaj bieżący okres z poprzednim, aby zobaczyć zmianę.',
  'How your coding time is distributed across the selected period.':
    'Rozkład czasu kodowania w wybranym okresie.',
  'A year-long visual heatmap of your coding consistency, streaks and active days.':
    'Roczna mapa regularności kodowania, serii i aktywnych dni.',
  'Your latest tracked sessions at a glance.': 'Podgląd ostatnich zarejestrowanych sesji.',
  'Commands you ran in the selected period, with run count, average duration and success rate. Filter by tests, builds, lint, installs or git.':
    'Polecenia uruchomione w wybranym okresie wraz z liczbą uruchomień, średnim czasem i wynikiem. Możesz filtrować testy, buildy, lint, instalacje i Git.',
  'AI worklog': 'Raport AI',
  'Pick a date range and a format — daily log, standup or client report — then generate a day-by-day summary of your work. It needs an AI provider key, which you can add in Settings.':
    'Wybierz zakres dat i format, a następnie wygeneruj podsumowanie pracy dzień po dniu. Wymagany klucz dostawcy AI możesz dodać w ustawieniach.',
  'Branches and languages': 'Gałęzie i języki',
  'See which branches and languages take most of your time.':
    'Sprawdź, które gałęzie i języki zajmują najwięcej czasu.',
  "You're all set": 'Wszystko gotowe',
  'Every page has its own short tour. You can replay them all from Settings.':
    'Każda strona ma krótką prezentację. Możesz uruchomić je ponownie w ustawieniach.',
  'Find a project': 'Znajdź projekt',
  'Search by name or remote URL. The counter shows how many repositories match.':
    'Szukaj według nazwy lub adresu repozytorium. Licznik pokazuje liczbę pasujących wyników.',
  'Your repositories': 'Twoje repozytoria',
  'Every repository tracked by the VS Code extension appears here. Open one to see its active time, focus score and sessions.':
    'Tutaj pojawia się każde repozytorium zarejestrowane przez rozszerzenie VS Code. Otwórz projekt, aby zobaczyć jego czas, skupienie i sesje.',
  'Session totals': 'Podsumowanie sesji',
  'Totals across your tracked sessions.': 'Łączne wartości dla zarejestrowanych sesji.',
  'Search and filter': 'Wyszukiwanie i filtry',
  'Search by project or branch, or narrow the log down to a single project.':
    'Szukaj według projektu lub gałęzi albo wybierz jeden projekt.',
  'Session log': 'Historia sesji',
  'Each row shows when a session started, its project and branch, how long it lasted and its focus score.':
    'Każdy wiersz pokazuje początek sesji, projekt, gałąź, czas trwania i poziom skupienia.',
  'Set your rate': 'Ustaw stawkę',
  'Choose hourly or monthly, pick a currency and save. Monthly rates are converted using a 160-hour month.':
    'Wybierz stawkę godzinową lub miesięczną oraz walutę. Stawka miesięczna jest przeliczana na podstawie 160 godzin.',
  'What your focus is worth': 'Wartość aktywnego czasu',
  'Earnings for the last 7 and 30 days are your active coding hours multiplied by your hourly rate.':
    'Wartości za ostatnie 7 i 30 dni to aktywne godziny pomnożone przez stawkę godzinową.',
  'API keys': 'Klucze API',
  'Create and manage the API keys used to connect your tools to DevPulse.':
    'Twórz klucze API używane do łączenia narzędzi z DevPulse i zarządzaj nimi.',
  'Used to calculate daily sessions and metrics, so set it to where you actually work.':
    'Strefa służy do obliczania dziennych sesji i statystyk. Ustaw miejsce, w którym pracujesz.',
  'OpenAI key': 'Klucz dostawcy AI',
  "Add your own key to enable AI summaries. It's only used for your own requests.":
    'Dodaj własny klucz, aby włączyć podsumowania AI. Jest używany tylko dla Twoich żądań.',
  'Replay the tour': 'Uruchom prezentację ponownie',
  'Reset all page tours here whenever you want a refresher.':
    'Tutaj możesz zresetować prezentacje wszystkich stron.',
  'This week': 'Ten tydzień',
  'This month (30d)': 'Ten miesiąc (30 dni)',
  'Effective hourly': 'Stawka godzinowa',
  'Based on your saved rate': 'Na podstawie zapisanej stawki',
  'No extension keys found.': 'Nie znaleziono kluczy rozszerzenia.',
  'No integration keys found.': 'Nie znaleziono kluczy integracji.',
  'Custom (OpenAI-compatible)': 'Własny (zgodny z OpenAI)',
  'Leave empty to use free models': 'Pozostaw puste, aby użyć darmowych modeli',
  'Model id from your OpenAI account': 'Identyfikator modelu z konta OpenAI',
  'Model id': 'Identyfikator modelu',
  'OpenRouter keys start with sk-or-': 'Klucze OpenRouter zaczynają się od sk-or-',
  'OpenAI keys start with sk- (sk-or- keys belong to OpenRouter)':
    'Klucze OpenAI zaczynają się od sk- (klucze sk-or- należą do OpenRouter)',
  'Failed to save settings': 'Nie udało się zapisać ustawień',
  'Failed to remove key': 'Nie udało się usunąć klucza',
  'Without a model a chain of free models is used. It is limited to a few days per run.':
    'Bez wybranego modelu używany jest łańcuch darmowych modeli. Jeden raport może obejmować tylko kilka dni.',
  'Requests are sent from the DevPulse server. A localhost address works only when the backend runs on the same machine and LLM_ALLOW_PRIVATE_BASE_URL=true.':
    'Żądania są wysyłane z serwera DevPulse. Adres localhost działa tylko wtedy, gdy backend jest uruchomiony na tej samej maszynie i LLM_ALLOW_PRIVATE_BASE_URL=true.',
  'A key is saved. Enter a new one to replace it.':
    'Klucz jest zapisany. Wpisz nowy, aby go zastąpić.',
  'Used only for your own requests.': 'Używany tylko dla Twoich żądań.',
  'Remove key': 'Usuń klucz',
  Report: 'Raport',
  'Copy code': 'Kopiuj kod',
  Response: 'Odpowiedź',
  'API reference is temporarily unavailable': 'Dokumentacja API jest chwilowo niedostępna',
  'The documentation is generated from the live DevPulse OpenAPI specification. Check that the backend is reachable, then try again.':
    'Dokumentacja jest generowana z aktualnej specyfikacji OpenAPI DevPulse. Sprawdź połączenie z backendem i spróbuj ponownie.',
  'Try again': 'Spróbuj ponownie',
  'Dashboard is temporarily unavailable': 'Panel jest chwilowo niedostępny',
  'Your session is still active. The server could not be reached or is receiving too many requests. Please try again.':
    'Twoja sesja jest nadal aktywna. Nie udało się połączyć z serwerem albo serwer otrzymuje zbyt wiele żądań. Spróbuj ponownie.',
  Email: 'E-mail',
  'Invalid email': 'Nieprawidłowy adres e-mail',
  'Password is required': 'Hasło jest wymagane',
  'Minimum 3 characters': 'Minimum 3 znaki',
  'Maximum 20 characters': 'Maksimum 20 znaków',
  'Only letters, numbers and underscores allowed':
    'Dozwolone są tylko litery, cyfry i znaki podkreślenia',
  'Password must be at least 8 characters': 'Hasło musi mieć co najmniej 8 znaków',
  'Verification code must be exactly 6 characters': 'Kod weryfikacyjny musi mieć dokładnie 6 znaków',
  'Stable read-only contract': 'Stabilny kontrakt tylko do odczytu',
  'DevPulse API documentation for integration endpoints.':
    'Dokumentacja API DevPulse dla zewnętrznych integracji.',
  Version: 'Wersja',
  'Use this API to bring DevPulse statistics into internal dashboards, billing systems, reports, bots, or any other server-side integration. It never exposes source-code contents and does not require a specific task tracker.':
    'Użyj tego API, aby pobierać statystyki DevPulse do wewnętrznych paneli, systemów rozliczeń, raportów, botów i innych integracji serwerowych. API nie udostępnia zawartości kodu źródłowego i nie wymaga konkretnego systemu zadań.',
  'Quick start': 'Szybki start',
  'Sign in to the DevPulse dashboard.': 'Zaloguj się do panelu DevPulse.',
  'Create an Integration key': 'Utwórz klucz integracji',
  'Open Settings → API Keys and select Integration.':
    'Otwórz Ustawienia → Klucze API i wybierz Integracja.',
  'Verify the key': 'Sprawdź klucz',
  'Call the ping endpoint with the X-API-Key header.':
    'Wywołaj endpoint ping z nagłówkiem X-API-Key.',
  'Read analytics': 'Odczytaj statystyki',
  'Use the same key with any endpoint in this reference.':
    'Użyj tego samego klucza z dowolnym endpointem opisanym na tej stronie.',
  'API surfaces': 'Obszary API',
  Surface: 'Obszar',
  Credential: 'Dane uwierzytelniające',
  Purpose: 'Przeznaczenie',
  'Public contract': 'Kontrakt publiczny',
  'Read aggregated analytics': 'Odczyt zagregowanych statystyk',
  Yes: 'Tak',
  'Upload extension events': 'Wysyłanie zdarzeń rozszerzenia',
  'No, extension only': 'Nie, tylko rozszerzenie',
  'Power the DevPulse web app': 'Obsługa aplikacji webowej DevPulse',
  'No, internal': 'Nie, wewnętrzne',
  'This page documents only the stable Integration API. Extension and dashboard endpoints may change with the corresponding DevPulse client and are intentionally excluded.':
    'Ta strona opisuje tylko stabilne API integracji. Endpointy rozszerzenia i panelu mogą zmieniać się razem z klientem DevPulse, dlatego nie są częścią publicznego kontraktu.',
  Authentication: 'Uwierzytelnianie',
  'All integration requests require an Integration API key in the':
    'Wszystkie żądania integracji wymagają klucza Integration API w nagłówku',
  'Store the key only on your server. Browser-based calls require the browser origin to be explicitly allowed by CORS.':
    'Przechowuj klucz tylko na serwerze. Wywołania z przeglądarki wymagają jawnego zezwolenia origin w konfiguracji CORS.',
  'An Extension key has only': 'Klucz Extension posiada tylko uprawnienie',
  'and will receive': 'i otrzyma tutaj odpowiedź',
  'here. Create an': '. Utwórz klucz',
  'key in Settings to obtain': 'w Ustawieniach, aby uzyskać uprawnienie',
  'Data semantics': 'Znaczenie danych',
  'Observed session time after confirmed idle intervals are removed. It is not the time VS Code remained open.':
    'Czas sesji po usunięciu potwierdzonych okresów bezczynności. Nie jest to czas, przez który VS Code pozostawał otwarty.',
  'A derived 0–100 indicator based on active versus idle time with a limited penalty for failed relevant commands. It is not an employee performance score.':
    'Wskaźnik 0–100 obliczony na podstawie czasu aktywnego i bezczynności z ograniczoną karą za nieudane istotne polecenia. Nie jest oceną pracownika.',
  'File attribution': 'Przypisanie czasu do plików',
  'Estimated time between active editor events, capped at five minutes per interval. Only workspace-relative paths are stored.':
    'Szacowany czas między aktywnymi zdarzeniami edytora, ograniczony do pięciu minut na przedział. Zapisywane są tylko ścieżki względne wobec projektu.',
  'Date ranges': 'Zakresy dat',
  'startDate and endDate are inclusive ISO 8601 timestamps. Daily timeseries values use the DevPulse user timezone.':
    'startDate i endDate są włącznymi znacznikami czasu ISO 8601. Dzienne wartości używają strefy czasowej użytkownika DevPulse.',
  'Download the OpenAPI JSON': 'Pobierz OpenAPI JSON',
  Responses: 'Odpowiedzi',
  'Every JSON response uses the same envelope. Endpoint payloads are always inside':
    'Każda odpowiedź JSON używa tej samej struktury. Dane endpointu zawsze znajdują się w polu',
  'Errors use': 'Błędy używają',
  'and include': 'i zawierają',
  and: 'oraz',
  'Common statuses': 'Typowe statusy',
  latest: 'ostatni',
  'generating…': 'generowanie…',
  'Name is required': 'Nazwa jest wymagana',
  file: 'plik',
  files: 'pliki',
  'one hour': 'jednej godziny',
  other: 'pozostałe',
  remaining: 'pozostało',
  'Time threshold met': 'Wymagany czas został osiągnięty',
  '7 days': '7 dni',
  '30 days': '30 dni',
  'Restart tour': 'Uruchom prezentację ponownie',
  'active time': 'czas aktywny',
  'VS Code Telemetry Bridge': 'Połączenie telemetrii VS Code',
  'BullMQ Event Ingestion': 'Przetwarzanie zdarzeń BullMQ',
  'PostgreSQL & Cache': 'PostgreSQL i pamięć podręczna',
  'AI Provider': 'Dostawca AI',
  'No events yet': 'Brak zdarzeń',
  'Receiving signals': 'Odbieranie sygnałów',
  'Last event time unavailable': 'Czas ostatniego zdarzenia jest niedostępny',
  'Not configured — open Settings': 'Nie skonfigurowano — otwórz Ustawienia',
};

export const DASHBOARD_COPY: Record<Locale, DashboardCopy> = {
  en: {
    pageTitles: {
      dashboard: 'Dashboard',
      projects: 'Projects',
      sessions: 'Sessions',
      earnings: 'Earnings',
      settings: 'Settings',
      fallback: 'DevPulse',
    },
    searchPlaceholder: 'Search everything…',
    docs: 'Docs',
    languageSelectorLabel: 'Interface language',
  },

  pl: {
    pageTitles: {
      dashboard: 'Panel główny',
      projects: 'Projekty',
      sessions: 'Sesje',
      earnings: 'Zarobki',
      settings: 'Ustawienia',
      fallback: 'DevPulse',
    },
    searchPlaceholder: 'Wyszukaj…',
    docs: 'Dokumentacja',
    languageSelectorLabel: 'Język interfejsu',
  },
};

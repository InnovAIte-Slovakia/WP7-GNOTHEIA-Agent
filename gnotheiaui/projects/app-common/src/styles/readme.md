## Styling / CSS

### Button usage

Cervena - Reset / Cancel / Close (ako na daupe)
Siva - Ikon buttony vo formularoch (ako na daupe)
Zelena - Submit button - ale iba ak je v spodnej liste
Modra - vsetko ostane:
    - submit editovania gridu
    - submit pod formickou (napr. search form)
    - ine ako submit/reset buttony vo footer panely
    - ikon buttony mimo formularu (napr. v headri sekcie ako bolo na daupe)
    - tlacidla vo formulari, ktore nie su iba ikony

### Margin collapse

!! Pozor na collapsovanie marginov, hlavne nad/pod tabulkami.
Defaultne, ak mate dva elementy vedla seba, ich marginy zplynu. 
Tomuto sa chceme vyhnut medzi elementami form-heading a table. 
Riesim to flex displayom na parent elemente. Ale samozrejme ak mate tieto elementy v nejakom custom componente, alebo len vrapnute v inom elemente, nezafunguje to a treba to na tom komponente poriesit (vacsinou pridanim d-flex flex-column).

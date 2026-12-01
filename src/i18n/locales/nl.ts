import { en } from './en';

type DeepString<T> = {
    [K in keyof T]: T[K] extends object
    ? DeepString<T[K]>
    : string;
};

export const nl: DeepString<typeof en> = {
    about: {
        eyebrow: 'IT Talent Platform',
        title: 'Over IT Talent',
        intro: 'IT Talent brengt kandidaten en recruiters samen via een platform dat zich richt op de IT-arbeidsmarkt.',
        missionTitle: 'Ons doel',
        missionDescription: 'We willen het voor IT-professionals en recruiters eenvoudiger maken om de juiste match te vinden.',
        candidatesTitle: 'Voor kandidaten',
        candidatesDescription: 'Kandidaten kunnen een profiel aanmaken, hun vaardigheden en ervaring presenteren, vacatures bekijken en hun sollicitaties beheren.',
        recruitersTitle: 'Voor recruiters',
        recruitersDescription: 'Recruiters kunnen bedrijfsinformatie beheren, vacatures publiceren en sollicitaties van kandidaten bekijken.',
    },
    common: {
        aboutThisApp: 'Over deze app',
        accepted: 'Geaccepteerd',
        actions: 'Acties',
        active: 'Actief',
        admin: 'Beheerder',
        applied: 'Gesolliciteerd',
        applications: 'Sollicitaties',
        backToDashboard: 'Terug naar dashboard',
        cancel: 'Annuleren',
        candidate: 'Kandidaat',
        clearFilters: 'Filters wissen',
        close: 'Sluiten',
        closed: 'Gesloten',
        confirmDeleteTitle: 'Verwijdering bevestigen',
        contract: 'Contract',
        continue: 'Doorgaan',
        created: 'Aangemaakt',
        currency: 'Valuta',
        dashboard: 'Dashboard',
        delete: 'Verwijderen',
        deleted: 'Verwijderd',
        draft: 'Concept',
        edit: 'Bewerken',
        email: 'E-mail',
        employmentType: 'Dienstverband',
        findJobs: 'Vacatures zoeken',
        flexible: 'Flexibel',
        freelance: 'Freelance',
        from: 'Vanaf',
        fullTime: 'Fulltime',
        home: 'Home',
        hybrid: 'Hybride',
        internship: 'Stage',
        language: 'Taal',
        loading: 'Laden...',
        location: 'Locatie',
        login: 'Inloggen',
        logout: 'Uitloggen',
        minimumLevel: 'Minimaal niveau',
        myMatches: 'Mijn matches',
        name: 'Naam',
        next: 'Volgende',
        notSpecified: 'Niet gespecificeerd',
        of: 'van',
        onsite: 'Op locatie',
        page: 'Pagina',
        pagination: 'Paginering',
        partTime: 'Parttime',
        paused: 'Gepauzeerd',
        pending: 'In behandeling',
        preferred: 'Voorkeur',
        previous: 'Vorige',
        profile: 'Profiel',
        published: 'Gepubliceerd',
        recruiter: 'Recruiter',
        refresh: 'Vernieuwen',
        register: 'Registreren',
        rejected: 'Afgewezen',
        required: 'Verplicht',
        reviewing: 'In behandeling',
        remote: 'Op afstand',
        role: 'Rol',
        salary: 'Salaris',
        save: 'Opslaan',
        saving: 'Opslaan...',
        search: 'Zoeken',
        skill: 'Vaardigheid',
        status: 'Status',
        suspended: 'Geschorst',
        title: 'Title',
        translations: 'Vertalingen',
        tryAgain: 'Opnieuw proberen',
        upTo: 'Tot',
        viewPublicWebsite: 'Bekijk publieke website',
        withdrawn: 'Ingetrokken',
        workMode: 'Werkmodus',
    },

    contentPage: {
        "loading": "Pagina laden...",
        "unavailable": "Deze pagina is momenteel niet beschikbaar."
    },

    accessibility: {
        skipToMainContent: 'Ga naar hoofdinhoud',
        mainNavigation: 'Hoofdnavigatie',
        closeNavigation: 'Navigatie sluiten',
        openNavigation: 'Navigatie openen',
        toggleNavigation: 'Navigatie in- of uitschakelen',
        updateSuccessful: 'Bijwerken geslaagd',
    },

    adminUsers: {
        title: 'Admin — Gebruikersbeheer',
        loading: 'Gebruikers laden...',
        loadError: 'Gebruikers kunnen niet worden geladen.',
        updateError: 'Gebruiker kan niet worden bijgewerkt.',
        deleteError: 'Gebruiker kan niet worden verwijderd.',
        noUsers: 'Geen gebruikers gevonden',
        editUser: 'Gebruiker bewerken',
        deleteConfirmation:
            'Weet je zeker dat je deze gebruiker wilt verwijderen?',
    },

    adminContent: {
        title: 'Beheer — Contentbeheer',
        description: 'Beheer de contentpagina’s van de website.',
        newPage: 'Nieuwe pagina',
        existingPages: 'Bestaande pagina’s',
        duplicateSlug: 'Er bestaat al een contentpagina met deze slug.',
        notCreated: 'Niet aangemaakt',
        loading: 'Contentpagina’s laden...',
        loadError: 'Contentpagina’s konden niet worden geladen.',
        createError: 'Contentpagina kon niet worden aangemaakt.',
        updateError: 'Content kon niet worden bijgewerkt.',
        publishError: 'Content kon niet worden gepubliceerd.',
        unpublishError: 'Publicatie kon niet ongedaan worden gemaakt.',
        deleteError: 'Content kon niet worden verwijderd.',
        deleteConfirmation: 'Weet je zeker dat je deze pagina wilt verwijderen?',
        noPages: 'Geen contentpagina’s gevonden.',
        slug: 'Slug',
        slugPlaceholder: 'bijv. over-ons',
        slugRequired: 'Slug is verplicht.',
        invalidSlug: 'Gebruik alleen kleine letters, cijfers en koppeltekens.',
        createPage: 'Pagina aanmaken',
        creating: 'Aanmaken...',
        editPage: 'Pagina bewerken',
        selectPage: 'Selecteer een pagina',
        selectLocale: 'Contenttaal',
        dutch: 'Nederlands',
        english: 'Engels',
        titleLabel: 'Titel',
        titlePlaceholder: 'Vul de paginatitel in',
        content: 'Content',
        save: 'Wijzigingen opslaan',
        saving: 'Opslaan...',
        saveSuccess: 'Content succesvol opgeslagen.',
        publish: 'Publiceren',
        publishing: 'Publiceren...',
        publishSuccess: 'Content succesvol gepubliceerd.',
        unpublish: 'Publicatie ongedaan maken',
        unpublishing: 'Publicatie ongedaan maken...',
        unpublishSuccess: 'Publicatie succesvol ongedaan gemaakt.',
        published: 'Gepubliceerd',
        draft: 'Concept',
        notTranslated: 'Niet vertaald',
        deleteTranslation: 'Vertaling verwijderen',
        deleteTranslationConfirmation:
            'Weet je zeker dat je deze taalvertaling wilt verwijderen?',
        preview: 'Preview',
        previewTitle: 'Inhoudsvoorbeeld',
        previewLoading: 'Preview laden...',
        previewError: 'De preview kon niet worden geladen.',
        previewNotFound: 'Er is geen inhoud beschikbaar voor deze taal.',
        previewDraft: 'Conceptvoorbeeld',
        editor: {
            loading: 'Editor laden...',
            linkDialogTitle: 'Link invoegen',
            linkUrlLabel: 'URL',
            linkUrlPlaceholder: 'https://',
            linkApply: 'Link toepassen',
            linkRemove: 'Link verwijderen',
            linkCancel: 'Annuleren',
            linkInvalidUrl: 'Voer een geldige URL in.',
            placeholder: 'Begin hier met schrijven...',
            linkPrompt: 'Voer de URL in:',
            bold: 'Vet',
            italic: 'Cursief',
            underline: 'Onderstrepen',
            strike: 'Doorhalen',
            code: 'Inline code',
            heading2: 'Kop 2',
            heading3: 'Kop 3',
            bulletList: 'Opsomming',
            orderedList: 'Genummerde lijst',
            blockquote: 'Citaat',
            link: 'Link',
            horizontalRule: 'Horizontale scheidingslijn',
        },
        validation: {
            titleRequired: 'De titel is verplicht.',
            titleMaxLength: 'De titel mag niet meer dan 200 tekens bevatten.',
            contentRequired: 'De content mag niet leeg zijn.',
            invalidValue: 'De ingevoerde waarde is ongeldig.',
        },
    },

    adminSkills: {
        category: 'Categorie',
        description: 'Beschrijving',
        title: 'Admin — Skills beheren',
        loading: 'Skills laden...',
        loadError: 'Skills konden niet worden geladen.',
        createError: 'Skill kon niet worden aangemaakt.',
        updateError: 'Skill kon niet worden bijgewerkt.',
        deleteError: 'Skill kon niet worden verwijderd.',
        skillInUseError:
            'Deze skill kan niet worden verwijderd omdat deze nog in gebruik is.',
        duplicateSlug:
            'Er bestaat al een skill met deze slug.',
        noSkills: 'Geen skills gevonden',
        noSkillsMatch:
            'Geen skills gevonden die overeenkomen met je zoekopdracht.',
        searchPlaceholder: 'Zoek naar skills...',
        createSkill: 'Skill aanmaken',
        editSkill: 'Skill bewerken',
        deleteSkill: 'Skill verwijderen',
        nameRequired: 'Naam is verplicht.',
        slugRequired: 'Slug is verplicht.',
        categoryRequired: 'Categorie is verplicht.',
        deleteConfirmation:
            'Weet je zeker dat je deze skill wilt verwijderen?',
        nameTooShort: 'De naam moet minimaal 2 tekens bevatten.',
        nameTooLong: 'De naam mag maximaal 100 tekens bevatten.',

        categories: {
            frontend: 'Frontend',
            backend: 'Backend',
            fullstack: 'Fullstack',
            mobile: 'Mobiel',
            devops: 'DevOps',
            cloud: 'Cloud',
            data: 'Data',
            aiMl: 'AI / ML',
            security: 'Beveiliging',
            database: 'Database',
            testing: 'Testen',
            projectManagement: 'Projectmanagement',
            design: 'Design',
            other: 'Overig',
        },
    },

    auth: {
        password: 'Wachtwoord',
        accountType: 'Accounttype',
        emailRequired: 'E-mail is verplicht.',
        invalidEmail:
            'Vul een geldig e-mailadres in.',
        passwordMinLength:
            'Wachtwoord moet minimaal 8 tekens bevatten.',
        loginFailed: 'Inloggen mislukt.',
        loggingIn: 'Bezig met inloggen...',
        registrationFailed: 'Registratie mislukt.',
        creatingAccount:
            'Account wordt aangemaakt...',
        accountNotActive:
            'Account is niet actief.',
        firstNameRequired: 'Voornaam is verplicht.',
        lastNameRequired: 'Achternaam is verplicht.',
        passwordRequired: 'Wachtwoord is verplicht.',
        registrationFieldTooLong: 'Dit veld mag maximaal 100 tekens bevatten.',
        registrationComplete: 'Registratie ontvangen',
        registrationPendingApproval:
            'Je account is aangemaakt en wacht op goedkeuring door een beheerder. Je kunt inloggen zodra je account is goedgekeurd.',
        backToLogin: 'Terug naar inloggen',
    },

    candidateJobs: {
        eyebrow: 'Kandidaat',
        title: 'Vind je volgende kans',
        description:
            'Zoek gepubliceerde vacatures en filter ze op basis van je voorkeuren.',
        searchJobs: 'Vacatures zoeken',
        searchPlaceholder:
            'Titel, beschrijving of bedrijf',
        locationPlaceholder: 'Amsterdam',
        allWorkModes: 'Alle werkvormen',
        allEmploymentTypes:
            'Alle dienstverbanden',
        minimumSalary: 'Minimumsalaris',
        maximumSalary: 'Maximumsalaris',
        sort: 'Sorteren',
        newest: 'Nieuwste',
        titleSort: 'Titel',
        skills: 'Vaardigheden',
        loadingSkills:
            'Vaardigheden laden...',
        noSkills:
            'Geen vaardigheden beschikbaar.',
        unableToLoadJobs:
            'Vacatures kunnen niet worden geladen',
        loadError:
            'Vacatures kunnen niet worden geladen. Probeer het opnieuw.',
        invalidSearch:
            'De zoekopdracht is ongeldig. Controleer je filters.',
        loadingJobs:
            'Vacatures laden...',
        noJobsFound:
            'Geen vacatures gevonden',
        noJobsMatch:
            'Geen gepubliceerde vacatures komen overeen met je huidige zoekopdracht en filters.',
        jobsFound: 'vacatures gevonden',
        jobFound: 'vacature gevonden',
        loadingPage:
            'Pagina laden...',
        viewJob:
            'Vacature bekijken',
        pagination:
            'Paginering van vacatureresultaten',
        allSkills:
            'Alle vaardigheden',
        searchSkillsPlaceholder:
            'Vaardigheden zoeken...',
        noSkillsFound:
            'Geen vaardigheden gevonden.',
        workModesSelected:
            'werkvormen',
        employmentTypesSelected:
            'dienstverbanden',
        myMatches: 'Mijn matches',
        onlyMyMatches: 'Alleen mijn matches',
        matchScore: 'match',
    },

    candidateApplications: {
        eyebrow: 'Kandidaat',
        title: 'Mijn sollicitaties',
        description:
            'Bekijk de sollicitaties die je hebt ingediend en hun huidige status.',

        loading:
            'Sollicitaties laden...',

        accessDenied:
            'Toegang geweigerd',
        unauthorized:
            'Je hebt geen toegang om je sollicitaties te bekijken.',
        applicationsNotFound:
            'Sollicitaties niet gevonden',
        notFoundDescription:
            'We konden je sollicitaties momenteel niet vinden.',
        unableToLoad:
            'Sollicitaties kunnen niet worden geladen',
        loadError:
            'Er is iets misgegaan bij het laden van je sollicitaties. Probeer het opnieuw.',

        noApplications:
            'Nog geen sollicitaties',
        noApplicationsDescription:
            'Je hebt nog niet gesolliciteerd op vacatures. Bekijk beschikbare vacatures om je volgende kans te vinden.',
        browseJobs:
            'Vacatures bekijken',

        application:
            'sollicitatie',
        applications:
            'sollicitaties',

        coverLetterSubmitted:
            'Motivatiebrief ingediend',
        viewApplication:
            'Sollicitatie bekijken',

        details: {
            loading:
                'Sollicitatie laden...',
            accessDenied:
                'Toegang geweigerd',
            applicationNotFound:
                'Sollicitatie niet gevonden',
            unableToLoad:
                'Sollicitatie kan niet worden geladen',
            unauthorized:
                'Je hebt geen toegang om deze sollicitatie te bekijken.',
            notFound:
                'De sollicitatie kon niet worden gevonden of is niet langer beschikbaar.',
            loadError:
                'Er is iets misgegaan bij het laden van deze sollicitatie. Probeer het later opnieuw.',

            backToApplications:
                'Terug naar sollicitaties',
            eyebrow:
                'Sollicitatie van kandidaat',
            jobDetails:
                'Vacaturegegevens',
            jobDescription:
                'Vacatureomschrijving',
            noJobDescription:
                'Er is geen vacatureomschrijving beschikbaar.',
            applicationDetails:
                'Sollicitatiegegevens',
            lastUpdated:
                'Laatst bijgewerkt',
            coverLetter:
                'Motivatiebrief',
            withdrawApplication:
                'Sollicitatie intrekken',
            withdrawDescription:
                'Je kunt je sollicitatie intrekken zolang deze nog wordt verwerkt.',
            withdrawing:
                'Intrekken...',
            withdrawConfirmation:
                'Weet je zeker dat je deze sollicitatie wilt intrekken?',
            withdrawUnauthorized:
                'Je hebt geen toestemming om deze sollicitatie in te trekken.',
            withdrawNotFound:
                'De sollicitatie kon niet worden gevonden.',
            withdrawError:
                'De sollicitatie kon niet worden ingetrokken. Probeer het opnieuw.',
            demoReadOnly: 'Deze actie is uitgeschakeld voor demo-accounts. Je kunt de sollicitatie alleen bekijken.',
        },
    },

    candidateMatches: {
        eyebrow: 'Kandidaat',
        title: 'Jouw vacaturematches',
        description: 'Ontdek gepubliceerde vacatures die bij jouw vaardigheden passen.',
        loading: 'Je matches worden geladen...',
        loadError: 'Je matches konden niet worden geladen. Probeer het opnieuw.',
        emptyTitle: 'Nog geen matches',
        emptyDescription: 'Voeg vaardigheden toe aan je profiel en bekijk beschikbare vacatures om je matches te verbeteren.',
        matchScore: 'match',
        matchingSkills: 'Overeenkomende vaardigheden',
        skillGaps: 'Vaardigheden om te ontwikkelen',
        yourLevel: 'Jouw niveau:',
        requiredLevel: 'Vereist niveau:',
        calculatedAt: 'Berekend:',
        viewJob: 'Bekijk vacature',
    },

    candidateJobDetails: {
        loading: 'Vacature laden...',
        jobIdMissing: 'Vacature-ID ontbreekt.',
        jobNotFound: 'Vacature niet gevonden',
        unableToLoad: 'Vacature kan niet worden geladen',
        jobUnavailable:
            'Deze vacature is niet meer beschikbaar of kon niet worden gevonden.',
        loadError:
            'Er is iets misgegaan bij het laden van deze vacature. Probeer het opnieuw.',

        backToJobs: 'Terug naar vacatures',
        jobOpportunity: 'Vacature',
        aboutTheJob: 'Over de vacature',
        applyForThisJob: 'Solliciteer op deze vacature',

        applicationSubmitted: 'Sollicitatie ingediend',
        applicationSuccess: 'Je hebt succesvol gesolliciteerd op deze vacature.',
        viewMyApplications: 'Mijn sollicitaties bekijken',

        applicationSubmittedDemo: 'Demo sollicitatie',
        applicationSuccessDemo:
            'Dit is een demo. Je sollicitatie is niet daadwerkelijk verstuurd of verwerkt. Bedankt voor je interesse!',
        viewMyApplicationsDemo: 'Mijn sollicitaties bekijken',

        alreadyApplied: 'Al gesolliciteerd',
        alreadyAppliedDescription:
            'Je hebt al gesolliciteerd op deze vacature.',

        coverLetter: 'Motivatiebrief',
        cvUpload: 'Cv / cv-bestand',
        cvFileTypes:
            'Toegestane bestandsformaten: PDF, DOC, DOCX. Als de server dit ondersteunt, worden DOC- en DOCX-bestanden naar PDF omgezet.',
        selectedCv: 'Geselecteerd bestand',
        removeSelectedCv: 'Geselecteerd bestand verwijderen',

        existingCv: 'Huidig cv',
        viewCv: 'Cv bekijken',
        hideCv: 'Cv verbergen',
        replaceCv: 'Cv vervangen',
        replacingCv: 'Cv wordt vervangen',
        cancelCvReplacement: 'Cv vervangen annuleren',

        cvSettings: 'Cv-instellingen',
        uploadYourCv: 'Upload je cv',
        chooseFile: 'Bestand kiezen',
        cvUploaded: 'Geüpload',
        cvSavedAsPdf: "Je cv is opgeslagen als PDF.",
        cvUploading: 'Cv uploaden...',
        cvConverting: 'Cv uploaden en omzetten naar PDF...',
        cvUploadConsentPrompt:
            'Geef toestemming om het cv te uploaden en naar PDF om te zetten.',
        cvUploadError: 'Je cv kon niet worden geüpload. Probeer het opnieuw.',
        cvReadyToUpload: 'Klaar om te uploaden',
        cvLoading: 'Cv laden...',
        cvPreviewError:
            'De cv-preview kan niet worden geladen.',
        cvPdfPreviewOnly:
            'Alleen PDF-bestanden kunnen hier worden bekeken. Het geüploade bestand blijft hierboven beschikbaar.',
        deleteCv: 'Cv verwijderen',
        deletingCv: 'Cv verwijderen...',
        deleteCvError:
            'Je cv kon niet worden verwijderd. Probeer het opnieuw.',
        deleteCvConfirmation:
            'Weet je zeker dat je je huidige cv wilt verwijderen? Het cv wordt uit deze sollicitatie verwijderd.',

        invalidCvFile: 'Selecteer een cv in PDF-, DOC- of DOCX-formaat.',
        cvRetentionConsent:
            'Ik geef toestemming om mijn cv veilig te bewaren en te gebruiken voor toekomstige vacatures.',

        optional: 'optioneel',
        coverLetterPlaceholder:
            'Vertel de recruiter waarom jij goed bij deze functie past...',

        submitting: 'Indienen...',
        applyNow: 'Nu solliciteren',
        continue: 'Doorgaan',

        submitError:
            'Je sollicitatie kon niet worden ingediend. Probeer het opnieuw.',
        submitUnexpectedError:
            'Er is iets misgegaan bij het indienen van je sollicitatie.',

        requiredSkills: 'Vereiste vaardigheden',
        noRequiredSkills:
            'Geen vereiste vaardigheden opgegeven.',
        preferredSkills: 'Gewenste vaardigheden',
        noPreferredSkills:
            'Geen gewenste vaardigheden opgegeven.',
        company: 'Bedrijf',
        website: 'Website',
        expires: 'Verloopt',

        applicationStep: 'Stap 1 van 2',
        applicationFormTitle: 'Je sollicitatie',
        applicationFormDescription:
            'Vul je sollicitatie in door je motivatiebrief en cv toe te voegen.',
        reviewStep: 'Stap 2 van 2',
        reviewApplication: 'Controleer je sollicitatie',
        reviewApplicationDescription:
            'Controleer je gegevens zorgvuldig voordat je je sollicitatie indient. Je kunt teruggaan en indien nodig wijzigingen maken.',
        reviewJob: 'Vacature',
        reviewCoverLetter: 'Motivatiebrief',
        reviewCv: 'Cv',
        reviewConsent: 'Toestemming voor het bewaren van het cv',
        noCoverLetter: 'Geen motivatiebrief toegevoegd.',
        noCv: 'Geen cv toegevoegd.',
        cvRetentionConsentGiven:
            'Toestemming voor het bewaren van het cv: gegeven',
        editApplication: 'Terug naar bewerken',
        submitApplication: 'Sollicitatie indienen',
        coverLetterRequired:
            'Vul een motivatiebrief in voordat je doorgaat.',
        cvRequired:
            'Selecteer een cv voordat je doorgaat.',
        cvRetentionConsentRequired:
            'Geef toestemming om je cv te bewaren voordat je doorgaat.',

        match: {
            title: 'Jouw match met deze vacature',
            loading: 'Je match wordt geladen...',
            error: 'Je match kon niet worden geladen.',
            score: 'match met deze vacature',
            strengths: 'Jouw sterke punten',
            gaps: 'Ontbrekende vaardigheden',
            noStrengths: 'Er zijn nog geen sterke punten beschikbaar.',
            noGaps: 'Er zijn geen ontbrekende vaardigheden.',
            noMatch: 'Er is nog geen match berekend voor deze vacature.',
        },
    },

    candidateSkills: {
        eyebrow: 'Vaardigheden',
        title: 'Mijn vaardigheden',
        loading: 'Vaardigheden laden...',
        loadError: 'Je vaardigheden kunnen niet worden geladen.',
        selectSkill: 'Vaardigheid',
        selectPlaceholder: 'Selecteer een vaardigheid',
        proficiency: 'Beheersingsniveau',
        experience: 'Jaren ervaring',
        years: 'jaar',
        saving: 'Opslaan...',
        add: 'Vaardigheid toevoegen',
        save: 'Opslaan',
        cancel: 'Annuleren',
        edit: 'Bewerken',
        remove: 'Verwijderen',
        empty: 'Je hebt nog geen vaardigheden toegevoegd.',
        selectRequired: 'Selecteer een vaardigheid.',
        added: 'Vaardigheid succesvol toegevoegd.',
        updated: 'Vaardigheid succesvol bijgewerkt.',
        removed: 'Vaardigheid succesvol verwijderd.',
        duplicate: 'Je hebt deze vaardigheid al toegevoegd.',
        notFound: 'De geselecteerde vaardigheid kon niet worden gevonden.',
        addError: 'De vaardigheid kon niet worden toegevoegd.',
        updateError: 'De vaardigheid kon niet worden bijgewerkt.',
        removeError: 'De vaardigheid kon niet worden verwijderd.',
        deleteConfirmation: 'Weet je zeker dat je deze vaardigheid wilt verwijderen?',
        unavailable: 'Vaardigheden niet beschikbaar',
        proficiencyShort: 'Beheersing',
        experienceShort: 'Ervaring',
    },

    companyManagement: {
        title: 'Bedrijf',
        loading: 'Bedrijfsgegevens laden...',
        unavailable: 'Bedrijfsgegevens niet beschikbaar',
        noCompany: 'Je bent momenteel niet gekoppeld aan een bedrijf.',
        createCompany: 'Bedrijf aanmaken',
        information: 'Bedrijfsgegevens',
        name: 'Bedrijfsnaam',
        description: 'Beschrijving',
        website: 'Website',
        location: 'Locatie',
        namePlaceholder: 'Bijv. Acme Technologies',
        descriptionPlaceholder: 'Beschrijf kort je bedrijf...',
        websitePlaceholder: 'Bijv. https://www.example.nl',
        locationPlaceholder: 'Bijv. Amsterdam, Nederland',
        createdAt: 'Aangemaakt op',
        saving: 'Opslaan...',
        save: 'Opslaan',
        saveSuccess: 'Bedrijfsgegevens succesvol opgeslagen.',
        createSuccess: 'Bedrijf succesvol aangemaakt.',
        unauthorizedRead: 'Je hebt geen toestemming om bedrijfsgegevens te bekijken.',
        serverLoadError: 'Er is een serverfout opgetreden bij het laden van de bedrijfsgegevens.',
        connectionError: 'Kan geen verbinding maken met de server. Controleer je verbinding en probeer het opnieuw.',
        loadError: 'Bedrijfsgegevens kunnen niet worden geladen.',
        unauthorizedModify: 'Je hebt geen toestemming om bedrijfsgegevens te wijzigen.',
        validationError: 'Controleer de bedrijfsgegevens en probeer het opnieuw.',
        existsError: 'Er bestaat al een bedrijf met deze gegevens.',
        processError: 'De bedrijfsgegevens konden niet worden verwerkt. Controleer je invoer.',
        serverSaveError: 'Er is een serverfout opgetreden. Probeer het later opnieuw.',
        saveError: 'Bedrijfsgegevens konden niet worden opgeslagen.',
        createError: 'Bedrijf kon niet worden aangemaakt.',
        validationNameRequired: 'Bedrijfsnaam is verplicht.',
        validationNameMinLength: 'De bedrijfsnaam moet minimaal 2 tekens bevatten.',
        validationDescriptionRequired: 'Beschrijving is verplicht.',
        validationDescriptionMinLength: 'De beschrijving moet minimaal 2 tekens bevatten.',
        validationWebsite: 'Voer een geldige website-URL in die begint met http:// of https://.',
        validationNameMaxLength: 'De bedrijfsnaam mag maximaal 150 tekens bevatten.',
        validationDescriptionMaxLength: 'De beschrijving mag maximaal 255 tekens bevatten.',
        validationLocationMaxLength: 'De locatie mag maximaal 255 tekens bevatten.',
        validationWebsiteRequired: 'Website van het bedrijf is verplicht.',
        validationLocationRequired: 'Locatie van het bedrijf is verplicht.',
    },

    dashboard: {
        jobIdMissing: 'Vacature-ID ontbreekt',
        loading:
            'Dashboard laden...',
        unavailable:
            'Dashboard niet beschikbaar',
        loadError:
            'Dashboard kan niet worden geladen. Probeer het opnieuw.',
        retry:
            'Opnieuw proberen',

        title:
            'Dashboard',
        eyebrow:
            'IT Talent Dashboard',
        welcomeBack:
            'Welkom terug',
        viewProfile:
            'Profiel bekijken',

        candidate: {
            dashboardLabel:
                'Kandidaatdashboard',
            complete:
                'volledig',
            editProfile:
                'Profiel bewerken',
            applications:
                'Sollicitaties',
            totalApplications:
                'Totaal aantal sollicitaties',
            viewApplications:
                'Sollicitaties bekijken',
            availableJobs:
                'Beschikbare vacatures',
            recommended:
                'aanbevolen',
            browseJobs:
                'Vacatures bekijken',
            skills:
                'Vaardigheden',
            skillsInProfile:
                'Vaardigheden in je profiel',
            manageProfile:
                'Profiel beheren',
            applicationOverview:
                'Overzicht sollicitaties',
            applicationsByStatus:
                'Sollicitaties per status',
            recentApplications:
                'Recente sollicitaties',
            latestApplications:
                'Je laatste sollicitaties',
            viewAll:
                'Alles bekijken',
            noApplications:
                'Je hebt nog geen sollicitaties ingediend.',
            recentJobs:
                'Recente vacatures',
            latestOpportunities:
                'Laatste kansen',
            browseAll:
                'Alles bekijken',
            noJobs:
                'Er zijn momenteel geen gepubliceerde vacatures beschikbaar.',
        },

        recruiter: {
            dashboardLabel:
                'Recruiterdashboard',
            company:
                'Bedrijf',
            noCompany:
                'Geen bedrijf',
            manageCompany:
                'Bedrijf beheren',
            jobs:
                'Vacatures',
            manageJobs:
                'Vacatures beheren',
            applications:
                'Sollicitaties',
            totalApplications:
                'Totaal aantal sollicitaties',
            viewApplications:
                'Sollicitaties bekijken',
            editProfile:
                'Profiel bewerken',
            applicationOverview:
                'Overzicht sollicitaties',
            applicationsByStatus:
                'Sollicitaties per status',
            recentApplications:
                'Recente sollicitaties',
            latestCandidates:
                'Laatste kandidaten',
            noApplications:
                'Er zijn nog geen sollicitaties ontvangen.',
            recentJobs:
                'Recente vacatures',
            latestVacancies:
                'Laatste vacatures',
            noJobs:
                'Er zijn nog geen vacatures aangemaakt.',
            viewAll:
                'Alles bekijken',
        },

        admin: {
            administration:
                'Administratie',
            tools:
                'Admin-tools',
            description:
                'Beheer gebruikers en platformadministratie.',
            manageUsers:
                'Gebruikers beheren',
            manageSkills:
                'Skills beheren',
            pages: "Pagina's",
            allPages: "Alle pagina's",
            newPage: "Nieuwe pagina",
        },

        account: {
            account:
                'Account',
            yourAccount:
                'Jouw account',
        },
    },

    demo: {
        readOnlyTitle: 'Demomodus: deze pagina is alleen-lezen.',
        readOnlyDescription:
            'Demo-accounts kunnen deze informatie bekijken, maar niets wijzigen.',
        profileEditDisabled: 'Het bewerken van het profiel is uitgeschakeld in de demomodus.',
        companyCreateDisabled: 'Het aanmaken van een bedrijf is uitgeschakeld in de demomodus.',
        companySaveDisabled: 'Opslaan is uitgeschakeld in de demomodus.',
        companyReadOnly: 'Bedrijfsgegevens kunnen in de demomodus alleen worden bekeken.',
        jobCreateDisabled: 'Het aanmaken van vacatures is uitgeschakeld in de demomodus.',
        jobEditDisabled: 'Het bewerken van vacatures is uitgeschakeld in de demomodus.',
        jobStatusDisabled: 'Het wijzigen van de vacaturestatus is uitgeschakeld in de demomodus.',
        jobPublishDisabled: 'Publiceren is uitgeschakeld in de demomodus.',
        jobPauseDisabled: 'Pauzeren is uitgeschakeld in de demomodus.',
        jobCloseDisabled: 'Sluiten is uitgeschakeld in de demomodus.',
        jobResumeDisabled: 'Hervatten is uitgeschakeld in de demomodus.',
        jobReopenDisabled: 'Opnieuw openen is uitgeschakeld in de demomodus.',
        jobRequirementsDisabled:
            'Het beheren van vereisten is uitgeschakeld in de demomodus.',
        jobSaveDisabled: 'Opslaan is uitgeschakeld in de demomodus.',
        noSkillsAvailable: 'Geen vaardigheden beschikbaar.',
    },

    errors: {
        "pageNotFound": 'Pagina niet gevonden',
        "pageNotFoundDescription": "De pagina die je zoekt bestaat niet of is verplaatst.",
        "backToHome": "Terug naar voorpagina",
    },

    feedback: {
        somethingWentWrong: 'Er is iets misgegaan',
        loading: 'Laden...',

        richText: {
            toolbarLabel: 'Tekstopmaak',
            heading2: 'Kop 2',
            heading3: 'Kop 3',
            bold: 'Vet',
            italic: 'Cursief',
            underline: 'Onderstrepen',
            bulletList: 'Opsomming',
            orderedList: 'Genummerde lijst',
            link: 'Link',
            enterUrl: 'Voer URL in',
            undo: 'Ongedaan maken',
            redo: 'Opnieuw uitvoeren',
            visualEditor: 'Visuele editor',
            html: 'HTML',
            visual: 'Visueel',
            placeholder: 'Begin met typen...',
            editorLabel: 'Teksteditor',
            htmlSourceLabel: 'HTML-bron',
        },
    },

    landing: {
        title:
            'IT Talent',
        eyebrow:
            'IT Talent Platform',
        subtitle:
            'Verbind talent met de juiste IT-kansen.',
        description:
            'IT Talent helpt kandidaten en recruiters met elkaar te verbinden via een gericht platform voor de IT-arbeidsmarkt.',
        goToDashboard:
            'Ga naar dashboard',
        getStarted:
            'Aan de slag',
        demoLoading: 'Demo-account openen...',
        demoLoginError: 'Demo-toegang is momenteel niet beschikbaar. Probeer het later opnieuw.',
        demoStartup: {
            title: 'Je demo wordt opgestart',
            description:
                'We bereiden je demo-omgeving voor. Een ogenblik geduld...',
            render: {
                name: 'Render',
                description: 'Verbinding maken met de backend',
                status: 'Verbinden...',
            },
            neon: {
                name: 'Neon',
                description: 'Databaseverzoeken worden verwerkt via de backend',
                status: 'Via backend',
            },
            github: {
                name: 'GitHub',
                description: 'Broncode- en deploymentplatform',
                status: 'Deploymentbron',
            },
            account: 'Account',
            candidate: 'Kandidaat',
            recruiter: 'Recruiter',
        },

        candidates: {
            label:
                'Voor kandidaten',
            title:
                'Bouw aan je IT-carrière',
            description:
                'Maak je profiel aan en presenteer je vaardigheden en ervaring aan potentiële werkgevers.',
            createAccount:
                'Maak je account aan',
            demoAccess: 'Bekijk als kandidaat',
        },

        recruiters: {
            label:
                'Voor recruiters',
            title:
                'Vind IT-talent',
            description:
                'Maak je recruiterprofiel aan en kom in contact met professionals voor je wervingsbehoeften.',
            getStarted:
                'Aan de slag',
            demoAccess: 'Bekijk als recruiter',
        },
    },

    profile: {
        title:
            'Profiel',
        account:
            'Account',
        accountInformation:
            'Accountgegevens',
        firstName:
            'Voornaam',
        lastName:
            'Achternaam',
        editAccount:
            'Account bewerken',
        saveAccount:
            'Account opslaan',
        candidateProfile:
            'Kandidaatprofiel',
        createCandidateProfile:
            'Kandidaatprofiel aanmaken',
        editProfile:
            'Profiel bewerken',
        loading:
            'Kandidaatprofiel laden...',
        profileUnavailable:
            'Profiel niet beschikbaar',
        headline:
            'Kopregel',
        summary:
            'Samenvatting',
        minimumSalary:
            'Minimumsalaris',
        maximumSalary:
            'Maximumsalaris',
        currency:
            'Valuta',
        availabilityDate:
            'Beschikbaarheidsdatum',
        availability:
            'Beschikbaarheid',
        remotePreference:
            'Voorkeur voor werken op afstand',
        saveProfile:
            'Profiel opslaan',
        createProfile:
            'Profiel aanmaken',
        profileUpdated:
            'Profiel succesvol bijgewerkt.',
        profileCreated:
            'Profiel succesvol aangemaakt.',
        accountUpdated:
            'Accountgegevens zijn succesvol bijgewerkt.',
        unauthorizedAccess:
            'Je hebt geen toegang tot je kandidaatprofiel.',
        serverLoadError:
            'De server heeft een fout veroorzaakt bij het laden van je kandidaatprofiel.',
        connectionError:
            'Kan geen verbinding maken met de server. Controleer je verbinding en probeer het opnieuw.',
        loadError:
            'Je kandidaatprofiel kan niet worden geladen.',
        unauthorizedModify:
            'Je hebt geen toestemming om je kandidaatprofiel te wijzigen.',
        invalidInformation:
            'Controleer je profielgegevens en probeer het opnieuw.',
        invalidAccountInformation:
            'Controleer je voornaam en achternaam en probeer het opnieuw.',
        profileAlreadyExists:
            'Er bestaat al een kandidaatprofiel.',
        processingError:
            'De profielgegevens konden niet worden verwerkt. Controleer je invoer.',
        serverError:
            'De server heeft een fout veroorzaakt. Probeer het later opnieuw.',
        updateError:
            'Je kandidaatprofiel kan niet worden bijgewerkt.',
        createError:
            'Je kandidaatprofiel kan niet worden aangemaakt.',
        accountUpdateError:
            'Je accountgegevens kunnen niet worden bijgewerkt.',
        recruiterInformation:
            'Recruiterinformatie',
        recruiterLoading:
            'Recruiterprofiel laden...',
        recruiterUnavailable:
            'Recruiterprofiel niet beschikbaar',
        recruiterLoadError:
            'Het recruiterprofiel kon niet worden geladen.',
        recruiterUpdated:
            'Recruiterprofiel opgeslagen.',
        recruiterUpdateError:
            'Het recruiterprofiel kon niet worden opgeslagen.',
        jobTitle:
            'Functietitel',
        jobTitlePlaceholder:
            'bijv. Senior Recruiter',
        saveRecruiterProfile:
            'Profiel opslaan',

        validation: {
            required: 'Dit veld is verplicht.',
            minLength: 'Dit veld bevat te weinig tekens.',
            maxLength: 'Dit veld mag niet meer dan het toegestane aantal tekens bevatten.',
            invalidSalary: 'Vul een geldig salaris van minimaal 0 in.',
            invalidDate: 'Vul een geldige datum in.',
            salaryRange: 'Het minimumsalaris mag niet hoger zijn dan het maximumsalaris.',
            invalidValue: 'De ingevoerde waarde is ongeldig.',
        },
    },

    recruiterJobs: {
        noJobDescription: 'Geen vacatureomschrijving beschikbaar',
        applicationDetails: 'Sollicitatiedetails',
        title:
            'Vacatures',
        description:
            'Beheer de vacatures van je bedrijf.',
        newJob:
            'Nieuwe vacature',
        loading:
            'Vacatures laden...',
        loadError:
            'Je vacatures kunnen niet worden geladen. Probeer het opnieuw.',
        noJobs:
            'Nog geen vacatures',
        noJobsDescription:
            'Maak je eerste vacature aan om te beginnen met werven.',
        createFirstJob:
            'Maak je eerste vacature',
        yourJobs:
            'Je vacatures',
        locationNotSpecified:
            'Locatie niet opgegeven',
        salaryNotSpecified:
            'Salaris niet opgegeven',
        view:
            'Bekijken',
        jobNotFound:
            'Vacature niet gevonden.',
        jobIdMissing:
            'Vacature-ID ontbreekt.',
        unableToLoadDetails:
            'Deze vacature kan niet worden geladen.',
        backToJobs:
            'Terug naar vacatures',

        publish:
            'Vacature publiceren',
        publishing:
            'Publiceren...',
        pause:
            'Vacature pauzeren',
        pausing:
            'Pauzeren...',
        resume:
            'Vacature hervatten',
        resuming:
            'Hervatten...',
        close:
            'Vacature sluiten',
        closing:
            'Sluiten...',
        reopen:
            'Vacature heropenen',
        reopening:
            'Heropenen...',

        publishedSuccessfully:
            'Vacature succesvol gepubliceerd.',
        pausedSuccessfully:
            'Vacature succesvol gepauzeerd.',
        resumedSuccessfully:
            'Vacature succesvol hervat.',
        closedSuccessfully:
            'Vacature succesvol gesloten.',
        reopenedSuccessfully:
            'Vacature succesvol heropend.',

        publishError:
            'De vacature kon niet worden gepubliceerd. Probeer het opnieuw.',
        pauseError:
            'De vacature kon niet worden gepauzeerd. Probeer het opnieuw.',
        resumeError:
            'De vacature kon niet worden hervat. Probeer het opnieuw.',
        closeError:
            'De vacature kon niet worden gesloten. Probeer het opnieuw.',
        reopenError:
            'De vacature kon niet worden heropend. Probeer het opnieuw.',

        jobDescription:
            'Vacatureomschrijving',
        jobInformation:
            'Vacaturegegevens',
        expirationDate:
            'Vervaldatum',
        requirements:
            'Vereisten',
        requirementsDescription:
            'Vaardigheden die vereist of gewenst zijn voor deze functie.',
        manageRequirements:
            'Vereisten beheren',
        noRequirements:
            'Geen vereisten geconfigureerd.',
        requiredSkills:
            'Vereiste vaardigheden',
        preferredSkills:
            'Gewenste vaardigheden',
        jobDetails:
            'Vacaturegegevens',
        jobTitle:
            'Functietitel',
        titleRequired:
            'Functietitel is verplicht.',
        descriptionRequired:
            'Beschrijving is verplicht.',
        descriptionPlaceholder:
            'Beschrijf de functie, verantwoordelijkheden en verwachtingen...',
        jobTitlePlaceholder:
            'bijv. Senior Frontend Developer',
        locationPlaceholder:
            'bijv. Amsterdam, Nederland of op afstand',
        salaryExpiration:
            'Salaris & einddatum',
        salaryMin:
            'Minimumsalaris',
        salaryMax:
            'Maximumsalaris',

        jobRequirements:
            'Functie-eisen',
        jobRequirementsDescription:
            'Voeg de vaardigheden toe waar kandidaten over moeten beschikken.',
        selectSkill:
            'Selecteer een vaardigheid',
        type:
            'Type',
        addRequirement:
            'Functie-eis toevoegen',
        unknownSkill:
            'Onbekende vaardigheid',
        loadingRequirements:
            'Functie-eisen laden...',
        noRequirementsAddedYet:
            'Nog geen functie-eisen toegevoegd.',
        noRequirementsHaveBeenAdded:
            'Er zijn nog geen functie-eisen toegevoegd.',
        requirementsWillBeCreated:
            'De functie-eisen worden aangemaakt zodra je de vacature opslaat.',
        editJob:
            'Vacature bewerken',
        createJob:
            'Vacature aanmaken',
        updateJobDescription:
            'Werk de gegevens van je vacature bij.',
        createJobDescription:
            'Maak een nieuwe vacature aan voor je bedrijf.',
        saveChanges:
            'Wijzigingen opslaan',

        loadSkillsError:
            'Vaardigheden kunnen niet worden geladen.',
        loadJobError:
            'De vacature kan niet worden geladen.',
        loadRequirementsError:
            'Functie-eisen kunnen niet worden geladen.',
        selectSkillError:
            'Selecteer een vaardigheid.',
        validSkillError:
            'Selecteer een geldige vaardigheid.',
        minimumLevelRangeError:
            'Het minimale niveau moet tussen 1 en 5 liggen.',
        duplicateSkillError:
            'Deze vaardigheid is al toegevoegd.',
        addRequirementError:
            'De functie-eis kan niet worden toegevoegd.',
        updateRequirementError:
            'De functie-eis kan niet worden bijgewerkt.',
        deleteRequirementError:
            'De functie-eis kan niet worden verwijderd.',
        validEmploymentTypeError:
            'Selecteer een geldig dienstverband.',
        validWorkModeError:
            'Selecteer een geldige werkvorm.',
        minimumSalaryNegative:
            'Het minimumsalaris kan niet negatief zijn.',
        maximumSalaryNegative:
            'Het maximumsalaris kan niet negatief zijn.',
        salaryRangeError:
            'Het minimumsalaris kan niet hoger zijn dan het maximumsalaris.',
        expirationPastError:
            'De einddatum kan niet in het verleden liggen.',
        invalidSkillIds:
            'Een of meer vaardigheids-ID’s zijn ongeldig.',
        minimumSkillLevelError:
            'Het minimale vaardigheidsniveau moet tussen 1 en 5 liggen.',
        jobCreatedRequirementsError:
            'De vacature is aangemaakt, maar een of meer functie-eisen konden niet worden opgeslagen.',
        updateJobError:
            'De vacature kan niet worden bijgewerkt.',
        createJobError:
            'De vacature kan niet worden aangemaakt.',
        changeStatus: 'Status wijzigen',
        overview: 'Vacatureoverzicht',
        filters: 'Vacatures filteren',
        searchPlaceholder: 'Zoek op functietitel of locatie...',
        allStatuses: 'Alle statussen',
        allEmploymentTypes: 'Alle dienstverbanden',
        allWorkModes: 'Alle werkvormen',
        sortBy: 'Sorteren op',
        newest: 'Nieuwste eerst',
        oldest: 'Oudste eerst',
        sortTitle: 'Functietitel (A–Z)',
        expirySoonest: 'Vervaldatum (eerstvolgende)',
        noFilteredJobs: 'Geen vacatures gevonden',
        noFilteredJobsDescription: 'Pas je zoekopdracht of filters aan.',
        stats: {
            total: 'Alle vacatures',
            DRAFT: 'Concept',
            PUBLISHED: 'Gepubliceerd',
            PAUSED: 'Gepauzeerd',
            CLOSED: 'Gesloten',
        },
    },

    recruiterJobDetails: {
        loading:
            'Vacature laden...',
        tabsLabel: 'Onderdelen vacature',
    },

    recruiterJobForm: {
        currency: 'Valuta',
        loading:
            'Vacature laden...',
        backToJobs:
            'Terug naar vacatures',

        editTitle:
            'Vacature bewerken',
        createTitle:
            'Vacature aanmaken',

        editDescription:
            'Werk de gegevens van je vacature bij.',
        createDescription:
            'Maak een nieuwe vacature aan voor je bedrijf.',

        jobDetails:
            'Vacaturegegevens',
        jobTitle:
            'Functietitel',
        jobTitlePlaceholder:
            'bijv. Senior Frontend Developer',

        locationPlaceholder:
            'bijv. Amsterdam, Nederland',

        description:
            'Beschrijving',
        descriptionPlaceholder:
            'Beschrijf de functie, verantwoordelijkheden en verwachtingen...',

        salaryAndExpiration:
            'Salaris & einddatum',
        minimumSalary:
            'Minimumsalaris',
        maximumSalary:
            'Maximumsalaris',
        expirationDate:
            'Vervaldatum',

        jobRequirements:
            'Functie-eisen',
        requirementsDescription:
            'Voeg de vaardigheden toe waar kandidaten over moeten beschikken.',
        selectSkill:
            'Selecteer een vaardigheid',
        type:
            'Type',
        addRequirement:
            'Functie-eis toevoegen',
        loadingRequirements:
            'Functie-eisen laden...',
        noRequirementsYet:
            'Nog geen functie-eisen toegevoegd.',
        noRequirementsAdded:
            'Er zijn nog geen functie-eisen toegevoegd.',
        requirementsWillBeCreated:
            'De functie-eisen worden aangemaakt zodra je de vacature opslaat.',
        noSkillsFound:
            'Geen skills gevonden',
        saveChanges:
            'Wijzigingen opslaan',
        createJob:
            'Vacature aanmaken',

        unknownSkill:
            'Onbekende vaardigheid',

        unableToLoadSkills:
            'Vaardigheden kunnen niet worden geladen.',
        unableToLoadJob:
            'De vacature kan niet worden geladen.',
        unableToLoadRequirements:
            'Functie-eisen kunnen niet worden geladen.',

        selectSkillError:
            'Selecteer een vaardigheid.',
        invalidSkillError:
            'Selecteer een geldige vaardigheid.',
        minimumLevelError:
            'Het minimale niveau moet tussen 1 en 5 liggen.',
        duplicateSkillError:
            'Deze vaardigheid is al toegevoegd.',

        unableToAddRequirement:
            'De functie-eis kan niet worden toegevoegd.',
        unableToUpdateRequirement:
            'De functie-eis kan niet worden bijgewerkt.',
        unableToDeleteRequirement:
            'De functie-eis kan niet worden verwijderd.',

        titleRequired:
            'Functietitel is verplicht.',
        descriptionRequired:
            'Beschrijving is verplicht.',

        invalidEmploymentType:
            'Selecteer een geldig dienstverband.',
        invalidWorkMode:
            'Selecteer een geldige werkvorm.',

        minimumSalaryNegative:
            'Het minimumsalaris kan niet negatief zijn.',
        maximumSalaryNegative:
            'Het maximumsalaris kan niet negatief zijn.',
        minimumSalaryGreater:
            'Het minimumsalaris kan niet hoger zijn dan het maximumsalaris.',

        expirationPast:
            'De vervaldatum kan niet in het verleden liggen.',
        "expirationRequired": "Vul een vervaldatum in.",

        invalidSkillIds:
            'Een of meer vaardigheids-ID’s zijn ongeldig.',
        minimumSkillLevel:
            'Het minimale vaardigheidsniveau moet tussen 1 en 5 liggen.',

        jobCreatedRequirementsFailed:
            'De vacature is aangemaakt, maar een of meer functie-eisen konden niet worden opgeslagen.',

        unableToUpdateJob:
            'De vacature kan niet worden bijgewerkt.',
        unableToCreateJob:
            'De vacature kan niet worden aangemaakt.',
        "locationRequired": "Locatie is verplicht.",
        "descriptionMinLength": "Beschrijving moet minimaal 10 tekens bevatten.",
        "descriptionMaxLength": "Beschrijving mag maximaal 10.000 tekens bevatten.",
        descriptionCharacterCount: 'tekens',
    },

    recruiterApplications: {
        eyebrow:
            'Recruiter',
        title:
            'Sollicitaties',
        description:
            'Bekijk sollicitaties die op je vacatures zijn ingediend.',
        loading:
            'Sollicitaties laden...',
        accessDenied:
            'Toegang geweigerd',
        unauthorized:
            'Je hebt geen toegang om sollicitaties op je vacatures te bekijken.',
        unableToLoad:
            'Sollicitaties kunnen niet worden geladen',
        loadError:
            'Er is iets misgegaan bij het laden van de sollicitaties. Probeer het later opnieuw.',
        filters:
            'Filters voor sollicitaties',
        job:
            'Vacature',
        allJobs:
            'Alle vacatures',
        allStatuses:
            'Alle statussen',

        noApplications:
            'Geen sollicitaties gevonden',
        noApplicationsMatch:
            'Geen sollicitaties komen overeen met de geselecteerde filters.',

        coverLetterIncluded:
            'Motivatiebrief toegevoegd',
        viewDetails:
            'Bekijk details',

        details: {
            loading:
                'Sollicitatie laden...',
            accessDenied:
                'Toegang geweigerd',
            applicationNotFound:
                'Sollicitatie niet gevonden',
            unableToLoad:
                'Sollicitatie kan niet worden geladen',

            unauthorized:
                'Je hebt geen toegang om deze sollicitatie te bekijken.',
            notFound:
                'De sollicitatie kon niet worden gevonden.',
            loadError:
                'Er is iets misgegaan bij het laden van deze sollicitatie.',
            backToApplications:
                'Terug naar sollicitaties',
            eyebrow:
                'Sollicitatie van recruiter',
            application:
                'Sollicitatie',
            lastUpdated:
                'Laatst bijgewerkt',
            coverLetter:
                'Motivatiebrief',
            cv:
                'Cv van kandidaat',
            cvUnavailable:
                'Er is geen cv beschikbaar voor deze sollicitatie.',
            loadingCv:
                'Cv laden...',
            cvLoadError:
                'Het cv van de kandidaat kan niet worden geladen.',
            updateStatus:
                'Status bijwerken',
            accept:
                'Accepteren',
            reject:
                'Afwijzen',
            updatingStatus:
                'Status bijwerken...',
            updateUnauthorized:
                'Je hebt geen toestemming om deze sollicitatie bij te werken.',
            invalidStatus:
                'Deze sollicitatiestatus is ongeldig.',
            updateError:
                'De status van de sollicitatie kan niet worden bijgewerkt.',
            demoReadOnly: 'Deze actie is uitgeschakeld voor demo-accounts. Je kunt sollicitaties alleen bekijken.',
        },
    },

    recruiterMatches: {
        title: 'Passende kandidaten',
        description: 'Kandidaten gerangschikt op hun match met deze vacature.',
        onlyPublished: 'Publiceer deze vacature om passende kandidaten te bekijken.',
        loading: 'Passende kandidaten laden...',
        loadError: 'De passende kandidaten konden niet worden geladen.',
        empty: 'Er zijn nog geen passende kandidaten gevonden.',
        matchScore: 'match',
        skills: 'Vaardigheden van de kandidaat',
        level: 'Niveau:',
        skillGaps: 'Ontbrekende vaardigheden',
        requiredLevel: 'Vereist niveau:',
        filters: 'Filter op matchscore',
        allScores: 'Alle kandidaten',
        strongMatches: 'Sterke matches (80%+)',
        partialMatches: 'Gedeeltelijke matches (1–79%)',
        noMatches: 'Geen match (0%)',
        sortByScore: 'Sorteren op matchscore',
        highestFirst: 'Hoogste score eerst',
        lowestFirst: 'Laagste score eerst',
        noCandidatesForFilter: 'Geen kandidaten gevonden voor dit filter.',
        candidatesFound: 'kandidaten gevonden',
        candidatesOnThisPage: 'Kandidaten op deze pagina',
        strongMatchesOnThisPage: 'Sterke matches op deze pagina',
        totalFound: 'Totaal gevonden',
        filterCandidatesByScore: 'Filter kandidaten op matchscore',
        all: 'Alle',
        strongMatch: 'Sterke match',
        partialMatch: 'Gedeeltelijke match',
        noMatch: 'Geen match',
        hideDetails: 'Details verbergen',
        viewDetails: 'Bekijk details',
        noSkillDetails: 'Geen vaardigheidsdetails beschikbaar.',
        allCandidates: 'Alle',
        strongMatchesFilter: 'Sterke matches (80%+)',
        partialMatchesFilter: 'Gedeeltelijke matches (1–79%)',
        noMatchesFilter: 'Geen match (0%)',
        candidatesOf: 'van',
        overviewTitle: 'Mijn vacaturematches',
        overviewDescription: 'Bekijk welke kandidaten passen bij de gepubliceerde vacatures van je bedrijf.',
        publishedJobs: 'Gepubliceerde vacatures',
        totalMatches: 'Totaal aantal matches',
        strongMatchesTotal: 'Sterke matches',
        partialMatchesTotal: 'Gedeeltelijke matches',
        noMatchesTotal: 'Geen matches',
        selectJob: 'Selecteer een vacature',
        noPublishedJobs: 'Je hebt nog geen gepubliceerde vacatures.',
        selectedJob: 'Geselecteerde vacature',
        viewCandidates: 'Bekijk kandidaten',
        loadingJobs: 'Je gepubliceerde vacatures laden...',
        jobsLoadError: 'Je gepubliceerde vacatures konden niet worden geladen.',
        noPublishedJobsDescription: 'Publiceer een vacature om passende kandidaten te bekijken.',
        jobMatches: 'matches',
    },
};


const now = new Date();
const year = now.getFullYear();

const month = now.toLocaleString("fr-FR", { month: "long" });
const formattedMonth = month.charAt(0).toUpperCase() + month.slice(1);

const fr = {

    // Titre
    header : {
        title: "UNION POUR LE PROGRÈS"
    },

    // Barre de navigation
    navigation: {
    home: "Accueil",
    about: "À propos",
    event: "Événements",
    events: {
        past: "Passés",
        upcoming: "À venir"
    },
    contact: "Contact",
    donate: "Contribuer",
    search: {
        placeholder: "Vos questions sur l'UFP"
    },
    mode: {
        dark_mode: "Mode sombre",
        light_mode: "Mode clair"
    }
},

// Page d'accueil

home_page: {
    title: "Construisons ensemble une fraternité plus forte.",
    description: "Découvrez les événements ouverts aux membres et aux visiteurs, apprenez-en davantage sur Union for Progress et accédez aux ressources et au soutien destinés aux membres. Découvrez les événements ouverts aux membres et aux visiteurs, apprenez-en davantage sur Union for Progress et accédez aux ressources et au soutien destinés aux membres.",
    member_login: "Connexion des membres",
    join_us: "Rejoignez-nous",
    footer: `©${year} UFP. Tous droits réservés`
}, 

// Page de Connexion
login_page: {
    login: "Connexion",
    reset_password: "Réinitialiser le mot de pass",
    email_placeholder: "Entrez votre adresse e-mail",
    password_placeholder: "Entrez votre mot de passe"
},

password_reset: {
    reset_link: "Envoyer",
    email_placeholder: "Entrez votre adresse e-mail",
    set_message: "Si un compte existe pour cette adresse e-mail, un lien de réinitialisation du mot de passe a été envoyé.",
},

// Page À propos
about_page : {
  the_story: "L'histoire",
  the_story_content: ``,
  who_we_are: "Qui sommes-nous",
  whoe_we_are_content: ``,
  what_we_do: "Ce que nous faisons",
  what_we_do_content: ``,
  our_mission: "Notre mission",
  our_mission_content: ``
},

// Page des événements
past_event : {
title: "Découvrez les événements, les rassemblements, les échanges et les moments qui ont rapproché notre communauté.",
year_selection: "Sélectionnez une année pour voir les événements"
},

upcoming_event : {
    title: ``
},

// Page de contact

contact_page: {
    title: "Contactez-nous",
    description: "N'hésitez pas à utiliser le formulaire ou à nous envoyer un e-mail",
    other_way_to_contact: "Autres moyens de nous contacter",
    first_name: "Prénom",
    first_name_placeholder: "Entrez votre prénom",
    last_name: "Nom",
    last_name_placeholder: "Entrez votre nom",
    email : "E-mail",
    email_placeholder: "Entrez votre adresse e-mail",
    phone: "Téléphone",
    phone_placeholder: "Entrez votre numéro de téléphone",
    message: "Message",
    message_placeholder: "Saisissez votre message",
    submit: "Envoyer"
},

// page de donation
donate: {
    title: "Soutenez notre communauté",
    option_1: "OPTION 1",
    option_2: "OPTION 2",
    zelle_title: "Faire un don avec Zelle",
    zelle_description: "Envoyez votre contribution à: ",
    qr_code_title: "Scannez pour faire un don",
    qr_code_placeholder: "Le code QR sera ajouté ici",
    qr_code_description: "Scannez le code QR avec votre téléphone pour faire un don.",
    thank_you_note: "Merci pour votre générosité et votre soutien à notre communauté."
},

// Membres actifs et conseil d'administration

active_member :{
member_menu : "MENU DES MEMBRES",
menu : {
    payment: "Paiements",
    rules: "Règlements",
    meeting_and_assistance: "Réunions et assistance",
    meeting_summary: "Compte rendu des réunions",
    withdrawal: "Retraits",
   membership: "Adhésion",
    account: "Compte"

},
hide_menu : "Masquer le menu des membres",
show_menu: "Afficher le menu des membres",
member_home: "Espace membre",
sidebar: {
   navigation_label: "Navigation des membres",
   profile_label: "Profil du membre",
   membership_agreement: "Entente d’adhésion"
}

},



member_payments : {
    title: "Dossiers des membres",
    select_year: "Sélectionner une année",
    payment : "Paiements",
    infraction: "Infractions",
    summary: "Résumé",
    search : {
            placeholder: "Rechercher par ID ou prénom"
        },
    id : "Identifiant",
    first_name: "Prénom",
    last_name: "Nom ",

    all_payments: {
        monthly_payment : "Cotisation mensuelle",
        title: "Suivi des cotisations mensuelles",
        
        months_and_total : {
            jan : "Jan",
            fev : "Fév",
            mar : "Mar",
            apr : "Avr",
            may : "Mai",
            jun: "Juin",
            jul: "Juil",
            aug: "Août",
            sep: "Sep",
            oct: "Oct",
            nov: "Nov",
            dec: "Déc",
            y_fee: "Cotisation Annuelle",
            total: "Total",
            grand_total: "Total général",
            no_member_found: "Aucun membre trouvé"
        }




    },

    all_infractions: {
        infraction: "Infraction",
        title: "Suivi des infractions mensuelles",
          infraction_detail : {
                messenger : "MSG",
                late: "Retard",
                absence: "Absence" 
            },
            total: "Total",
            grand_total: "Total général"
        },
    

      all_summary : {
        summary: "Résumé",
        title: "Bilan annuel des membres",
        total_missing_payment: "Paiements manquants",
        total_paid: "Total payé",
        total_infraction: "Total des infractions",
        unpaid_annuel_fee: "Cotisation annuelle impayée",
        total_own: "Total dû"

    },



},

// Règles et règlements des membres

all_rules : {
    topic_1 : "Règles et règlements",
    topic_2 : "Calendrier des membres",

    rules_and_regulation : {
        title: "Règles et règlements",
        description: "Sélectionnez une catégorie pour consulter ses règles.",
        title_social : "Règles sociale",
        title_regulations: "Règlements",
        back_to_rule: "Retour aux règles",
        add_rule: "Ajouter une règle",
        no_social_rule_added_yet: "Aucune règle sociale n’a encore été ajoutée",
         no_regulation_rule_added_yet: "Aucun règlement n’a encore été ajoutée",
        create_rule : {  
                add_new_rule: "Ajouter une nouvelle règle",
                rule_title: "Titre de la règle",
                rule_placeholder : "Saisissez le titre de la règle",
                description: "Description",
                description_placeholder: "Décrivez la règle",
                date: "Date d'adoption",
                adding_rule: "Ajouter la règle",
                cancelling_rule: "Annuler",
                edit: "Modifier",
                delete: "Supprimer"

            },  
        

    },
    ruling_schedule: {
        title: "Groupes des Membres",
        group: "Groupe",
        description: "est actuellement sélectionné pour le service actif"

    },
},

// Réunions

info : {
    meeting: "Réunions",
    agenda: "Agenda",
    assistance: "Assistance",
    meeting_summary: "Compte Rendu"

},

meetings : { 
    title : "Détails des réunions du conseil d'administration",
    select_year: "Sélectionner une année",
    month: {
        jan: "Janvier",
        fev: "Février",
        mar: "Mars",
        apr: "Avril",
        may: "Mai", 
        jun: "Juin",
        jul: "Juillet",
        aug: "Août",
        sep: "Septembre",
        oct: "Octobre",
        nov: "Novembre",
        dec: "Décembre"
    },

    create_meeting :{
        title: "Réunion",
        description: "Aucun détail concernant la réunion de ce mois n'a été publié.",
        add_meeting: "+ Ajouter les détails de la réunion",
        meeting_detail : {
            title: "Ajouter les détails de la réunion",
            date: "Date de la réunion",
            time: "Heure de début",
            location: "Lieu",
            topics: "Détails de la réunion",
            detail: "Détail de la réunion",
            add_topic: "+ Ajouter un point",
            save: "Enregistrer la réunion",
            cancel: "Annuler",
            edit: "Modifier",
            delete: "Supprimer",
            update: "Modifier la réunion"
        }
    },
    status: {
        loading: "Chargement des réunions...",
        deleting: "Suppression en cours...",
        load_error_prefix: "Impossible de charger les réunions :",
        save_error_prefix: "Impossible d'enregistrer la réunion :",
        delete_error_prefix: "Impossible de supprimer la réunion :",
        unexpected_load_error: "Une erreur inattendue s’est produite lors du chargement des réunions.",
        unexpected_save_error: "Une erreur inattendue s’est produite lors de l’enregistrement de la réunion.",
        unexpected_delete_error: "Une erreur inattendue s’est produite lors de la suppression de la réunion.",
        confirm_delete: "Voulez-vous vraiment supprimer cette réunion ?"
    }



},

// Ordre du jour

agenda: {
    title: "Avez-vous un sujet à partager ?",
    post_agenda: "Publier votre sujet",
    create_agenda : {
        title: "Créer une publication à l'ordre du jour",
        agenda_proposol: "Titre de la proposition",
        description: "Description",
        agenda_proposol_placeholder: "Le titre de votre proposition",
        description: "Description",
        description_placeholder: "Decrivez la proposition",
        submit: "Soumettre",
        cancel: "Annuler",
        edit: "Modifier",
        delete: "Supprimer"
    },
    agenda_suggestion: "Suggestion à l'ordre du jour",
    no_agenda_posted: "Pas de suggestion partagée",

    edit_agenda: {
        topic: "Modifier la publication à l'ordre du jour",
        title: "Titre du sujet",
        description: "Description",
        save: "Enregistrer les modifications",
        cancel: "Annuler"


    }

},

// Assistance 
assistance : {
    title: "Assistance aux membres",
    description: "Consultez et publiez des demandes d'assistance",
    assistance_post : "Publier votre demande",
    create_post: {
        topic: "Créer une demande d'assistance",
        title: "Titre de la demande",
        assistance_title_placeholder: "Saisissez le titre de la demande",
        description: "Description",
        assistance_description_placeholder: "Decrivez la demande",
        submit: "Soumettre",
        cancel: "Annuler",
        edit: "Modifier",
        delete: "Supprimer"

    },

    assistance_request: "Demandes d'assistance",
    no_assistance_posted : "Pas de demande d'assistance Crée",
    edit_assistance: {
        topic: "Modifier la demande d'assistance",
        title: "Titre de la demande",
        description: "Description",
        save: "Enregistrer les modifications",
        cancel: "Annuler"


    }
},

// Compte rendu des réunions

meeting_summary: {
       title : "Compte rendu des réunions",
    select_year: "Sélectionner une année",
    month: {
        jan: "Janvier",
        fev: "Février",
        mar: "Mars",
        apr: "Avril",
        may: "Mai", 
        jun: "Juin",
        jul: "Juillet",
        aug: "Août",
        sep: "Septembre",
        oct: "Octobre",
        nov: "Novembre",
        dec: "Décembre"
    },

    create_summary :{
        title: "Compte rendu de la réunion de ",
        description: "Aucun compte rendu n'a été publié pour ce mois.",
        add_meeting: "+ Ajouter un compte rendu",
        summary_detail : {
            title: "Ajouter le compte rendu de la réunion",
            description: "Détails du compte rendu",
            add_topic: "+ Ajouter un point",
            save: "Enregistrer le compte rendu",
            cancel: "Annuler",
            edit: "Modifier"
        }
    },

    edit_summary: {
        title: "Modifier le compte rendu de réunion",
        description: "Détails du compte rendu",
        remove: "Supprimer",
        add_topic: "+ Ajouter un point",
        update: "Mettre à jour le compte rendu",
        cancel: "Annuler"


    },
    status: {
        loading: "Chargement des comptes rendus...",
        load_error_prefix: "Impossible de charger les comptes rendus :",
        save_error_prefix: "Impossible d'enregistrer le compte rendu :",
        unexpected_load_error: "Une erreur inattendue s’est produite lors du chargement des comptes rendus.",
        unexpected_save_error: "Une erreur inattendue s’est produite lors de l’enregistrement du compte rendu."
    }
},

// Retraits

withdrawal : {
    title: "Retraits",
    description: "Ajoutez un retrait ou consultez les opérations enregistrées ci-dessous",
    date: "Date",
    receiver: "Bénéficiaire",
    reason: "Motif",
    amount: "Montant",
    add_withdrawal: "Ajouter un retrait",

    submitted_withdrawal: {
        title: "Retraits enregistrés",
        year: "Année",
        all_years: "Toutes les années",
        placeholder: "Toutes les années",
        total_withdrawal: "Retraits",
        total_amount: "MONTANT TOTAL",
        no_withdrawal_submitted: "Aucun retrait soumis",
        use_above_form_to_add_withdrawal : "Utilisez le formulaire ci-dessus pour ajouter le premier retrait.",
        displaying_withdrawal : "Les retraits s’afficheront ici lorsque le bureau en publiera.",
        no_withdrawals_found: "Aucun retrait trouvé",
        no_withdrawals_found_description: "Choisissez une autre année ou ajoutez un retrait.",
        actions: "Actions",
        edit_withdrawal: "Modifier le retrait",
        delete_withdrawal: "Supprimer le retrait",
        delete_confirmation: "Supprimer le retrait de {receiver} ?",
        edit: "Modifier",
        delete: "Supprimer",
        save_changes: "Enregistrer les modifications",
        cancel: "Annuler"
    },
    validation: {
        date: "Choisissez une date.",
        receiver: "Saisissez un bénéficiaire.",
        reason: "Saisissez un motif.",
        amount: "Saisissez un montant.",
        amount_must_be_positive: "Le montant doit être supérieur à 0 $."
    },
    status: {
        loading: "Chargement des retraits...",
        saving: "Enregistrement en cours...",
        deleting: "Suppression en cours...",
        load_error_prefix: "Impossible de charger les retraits :",
        save_error_prefix: "Impossible d'enregistrer le retrait :",
        delete_error_prefix: "Impossible de supprimer le retrait :",
        unexpected_load_error: "Une erreur inattendue s’est produite lors du chargement des retraits.",
        unexpected_save_error: "Une erreur inattendue s’est produite lors de l’enregistrement du retrait.",
        unexpected_update_error: "Une erreur inattendue s’est produite lors de la modification du retrait.",
        unexpected_delete_error: "Une erreur inattendue s’est produite lors de la suppression du retrait."
    },
    accessibility: {
        totals: "Totaux des retraits",
        records: "Retraits",
        edit_for: "Modifier le retrait de {receiver}",
        delete_for: "Supprimer le retrait de {receiver}"
    }
},

// Compte

account : {
    name: "Nom",
    email: "E-mail",
    member_number: "Numéro de membre",
    not_provided: "Non renseigné",
    sign_out: "Se déconnecter",
    signing_out: "Déconnexion en cours...",
    sign_out_error_prefix: "Impossible de se déconnecter :",
    sign_out_error_unexpected: "Une erreur inattendue s’est produite lors de la déconnexion."
}

    
};

export default fr;

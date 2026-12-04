import type { TranslationMessages } from "ra-core";
import frenchMessages from "ra-language-french";

const customFrenchMessages: TranslationMessages = {
  ...frenchMessages,
  ra: {
    ...frenchMessages.ra,
    action: {
      ...frenchMessages.ra.action,
      clear_search: "Effacer la recherche",
    },
  },
  resources: {
    threads: { name: "Conversation |||| Conversations" },
    messages: { name: "Message |||| Messages" },
  },
  mail: {
    folders: {
      inbox: "Boîte de réception",
      starred: "Suivis",
      drafts: "Brouillons",
      sent: "Envoyés",
      junk: "Indésirables",
      trash: "Corbeille",
      archive: "Archives",
    },
    categories: {
      primary: "Principale",
      social: "Réseaux sociaux",
      updates: "Notifications",
      forums: "Forums",
      shopping: "Achats",
      promotions: "Promotions",
    },
    labels: {
      meeting: "réunion",
      work: "travail",
      important: "important",
      personal: "perso",
      budget: "budget",
      conference: "conférence",
      travel: "voyage",
    },
    tabs: {
      all: "Tous",
      unread: "Non lus",
    },
    list: {
      empty: "Aucune conversation",
      no_results: "Aucune conversation ne correspond à « %{q} »",
      unread: "Non lu",
      muted: "Ignoré",
      load_more_retry: "Échec du chargement, réessayer",
      draft: "Brouillon",
      no_recipient: "(aucun destinataire)",
      no_subject: "(aucun objet)",
      select: "Sélectionner %{subject}",
      select_all: "Tout sélectionner",
      select_by: "Sélectionner",
      selection: {
        all: "Tous",
        none: "Aucun",
        read: "Lus",
        unread: "Non lus",
        starred: "Suivis",
        unstarred: "Non suivis",
      },
      selected: "%{smart_count} sélectionnée |||| %{smart_count} sélectionnées",
    },
    sidebar: {
      categories: "Catégories",
      labels: "Libellés",
    },
    display: {
      no_selection: "Aucun message sélectionné",
      reply_to: "Répondre à :",
      cc: "Cc :",
    },
    action: {
      toggle_sidebar: "Afficher ou masquer le menu",
      back: "Retour",
      archive: "Archiver",
      move_to_junk: "Déplacer vers les indésirables",
      not_junk: "Pas un courrier indésirable",
      move_to_trash: "Placer dans la corbeille",
      move_to_inbox: "Déplacer vers la boîte de réception",
      delete_forever: "Supprimer définitivement",
      reply: "Répondre",
      reply_all: "Répondre à tous",
      forward: "Transférer",
      more: "Plus d'actions",
      mark_as_unread: "Marquer comme non lu",
      mark_as_read: "Marquer comme lu",
      mark_all_as_read: "Tout marquer comme lu",
      star: "Suivre la conversation",
      unstar: "Ne plus suivre la conversation",
      labels: "Libellés",
      category: "Catégorie",
      compose: "Nouveau message",
      discard: "Supprimer le brouillon",
      discard_many: "Supprimer les brouillons",
      mute: "Ignorer la conversation",
      unmute: "Ne plus ignorer la conversation",
    },
    confirm: {
      delete_title: "Supprimer définitivement cette conversation ?",
      delete_content:
        "La conversation et ses messages seront supprimés. Cette action est irréversible.",
      delete_many_title:
        "Supprimer définitivement cette conversation ? |||| Supprimer définitivement ces %{smart_count} conversations ?",
      delete_many_content:
        "La conversation et ses messages seront supprimés. Cette action est irréversible. |||| Les conversations et leurs messages seront supprimés. Cette action est irréversible.",
      discard_many_title:
        "Supprimer ce brouillon ? |||| Supprimer ces %{smart_count} brouillons ?",
      discard_many_content: "Cette action est irréversible.",
    },
    notification: {
      list: "Notifications",
      close: "Fermer",
      moved: "Conversation déplacée : %{folder}",
      moved_many:
        "Conversation déplacée : %{folder} |||| %{smart_count} conversations déplacées : %{folder}",
      deleted: "Conversation supprimée",
      deleted_many:
        "Conversation supprimée |||| %{smart_count} conversations supprimées",
      sent: "Message envoyé",
      discarded: "Brouillon supprimé",
      discarded_many:
        "Brouillon supprimé |||| %{smart_count} brouillons supprimés",
    },
    reply: {
      placeholder: "Répondre à %{name}...",
      placeholder_all: "Répondre à tous...",
      to: "À :",
      cc: "Cc :",
      sender_only: "Répondre à l'expéditeur uniquement",
      mute: "Ignorer cette conversation",
      send: "Envoyer",
      send_all: "Envoyer à tous",
    },
    compose: {
      title: "Nouveau message",
      forward: "Transférer",
      draft: "Brouillon",
      to: "À",
      cc: "Cc",
      addresses_help: "Séparez les adresses par des virgules",
      invalid_addresses:
        "Adresse invalide : %{addresses} |||| Adresses invalides : %{addresses}",
      subject: "Objet",
      placeholder: "Rédigez votre message...",
      saving: "Enregistrement...",
      saved: "Brouillon enregistré",
    },
    forward: {
      header: "---------- Message transféré ----------",
      from: "De :",
      date: "Date :",
      subject: "Objet :",
    },
  },
};

export default customFrenchMessages;

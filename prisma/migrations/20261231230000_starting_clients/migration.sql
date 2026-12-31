-- Les deux clients de départ. Une adresse déjà utilisée n'est pas modifiée.
INSERT INTO "Client" ("name", "slug", "logoUrl", "tagline", "description", "services", "website", "position", "active", "updatedAt")
VALUES
  ('HALF', 'half', '/clients/half.png', 'Spécialiste des accessoires sanitaires', 'HALF est une société Tunisienne spécialiste des accessoires sanitaires. HALF est une société d''importation et d''équipement tous produits de bâtiment.', ARRAY[]::TEXT[], 'https://www.half.com.tn', 0, true, CURRENT_TIMESTAMP),
  ('AUXILIIS-PINGERE', 'auxiliis-pingere', '/clients/auxiliis-pingere.png', 'Travaux de bâtiments neufs et rénovation générale', 'Créée en 2009 par Monsieur Fabrice Marques après avoir acquis une large expérience de 35 ans dans le domaine du bâtiment, AUXILIIS-PINGERE est une entreprise spécialisée dans les travaux de bâtiments neuf et rénovation générale.

## Personnel

Chez Auxiliis Pingere, nous sommes fiers de notre équipe dévouée et talentueuse. Chaque membre de notre personnel apporte une expertise unique et un engagement inébranlable à fournir les meilleurs services à nos clients.', ARRAY['Maçonnerie', 'Électricité', 'Plomberie', 'Plâtrerie', 'Revêtement de sol dur', 'Revêtement de sol souple', 'Ravalement et isolation thermique par l''extérieur et bardage'], 'https://auxiliis-pingere.fr', 1, true, CURRENT_TIMESTAMP)
ON CONFLICT ("slug") DO NOTHING;

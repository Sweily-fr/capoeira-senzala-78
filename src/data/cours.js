// Fichier principal qui importe toutes les données des cours par ville
import { CoursParVille } from './types';

// Import des données des cours par ville
import saintGermain from './cours/saint-germain.json';
import carrieresPoissy from './cours/carrieres-poissy.json';
import jouy from './cours/jouy.json';
import poissy from './cours/poissy.json';
import vaucresson from './cours/vaucresson.json';
import billy from './cours/bailly.json';
import gaillon from './cours/gaillon.json';
import hardricourt from './cours/hardricourt.json';
import verneuil from './cours/verneuil.json';
import vernouillet from './cours/vernouillet.json';
import guyancourt from './cours/guyancourt.json';
import chatou from './cours/chatou.json';
import mesnil from './cours/mesnil.json';
import triel from './cours/triel.json';
import carrieresSeine from './cours/carrieres-seine.json';
import coubron from './cours/coubron.json';
import saintNomLaBreteche from './cours/saint-nom-la-breteche.json';
import villeAvray from './cours/ville-avray.json';
import sartrouville from './cours/sartrouville.json';
import leVesinet from './cours/le-vesinet.json';
import croissySeine from './cours/croissy-seine.json';
import sarreUnion from './cours/sarre-union.json';
import diemeringen from './cours/diemeringen.json';
import saleilles from './cours/saleilles.json';
import leBoulou from './cours/le-boulou.json';
import saintDieDesVosges from './cours/saint-die-des-vosges.json';
import senones from './cours/senones.json';
// Import du fichier batucada
import batucada from './cours/batucada.json';

/**
 * Objet contenant toutes les données des cours par ville
 * @type {CoursParVille}
 */
const coursParVille = {
  'saint-germain': saintGermain,
  'carrieres-poissy': carrieresPoissy,
  'jouy': jouy,
  'poissy': poissy,
  'vaucresson': vaucresson,
  'bailly': billy,
  'gaillon': gaillon,
  'hardricourt': hardricourt,
  'verneuil': verneuil,
  'vernouillet': vernouillet,
  'guyancourt': guyancourt,
  'chatou': chatou,
  'mesnil': mesnil,
  'triel': triel,
  'carrieres-seine': carrieresSeine,
  'coubron': coubron,
  'saint-nom-la-breteche': saintNomLaBreteche,
  'ville-avray': villeAvray,
  'sartrouville': sartrouville,
  'le-vesinet': leVesinet,
  'croissy-seine': croissySeine,
  'sarre-union': sarreUnion,
  'diemeringen': diemeringen,
  'saleilles': saleilles,
  'le-boulou': leBoulou,
  'saint-die-des-vosges': saintDieDesVosges,
  'senones': senones,
  'batucada': batucada
};

export default coursParVille;

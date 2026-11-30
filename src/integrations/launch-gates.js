// Commercial launch gates. No public endpoints import or expose these integrations.
// Flipping a runtime flag is intentionally not enough: manual security review and
// explicit source change with tests are required before launch.
export const COMMERCIAL_GATES = Object.freeze({
  maria: Object.freeze({commercialName:"Maria",legacyName:"Íris",approved:false,requires:["Meta webhook/security review","tenant isolation","cost-limit tests","end-to-end homologation","manual publication approval"]}),
  seraphim: Object.freeze({commercialName:"Seraphim CRM",approved:false,requires:["CRM-only operation","tenant RBAC and security","contracted API","privacy/retention and recovery","synthetic integration tests","manual publication approval"]})
});
export function isCommercialIntegrationPublic(name){
  return Object.prototype.hasOwnProperty.call(COMMERCIAL_GATES,name) && COMMERCIAL_GATES[name].approved===true;
}

type Svoystva = { simvol: string };

export function OblastZadaniya({ simvol }: Svoystva) {
  return (
    <div className="oblast-zadaniya">
      <strong>{simvol}</strong>
    </div>
  );
}

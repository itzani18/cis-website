import { Page } from '../components/layout/Page'
import { PageIntro } from '../components/sections/PageIntro'
import { Button } from '../components/ui/Button'

export default function NotFound() {
  return (
    <Page title="Page not found" description="This page does not exist on the Choudhary Infocom Solution website.">
      <div className="pb-32">
        <PageIntro title="This page does not exist" below={<Button to="/" arrow className="mt-10">Go to the home page</Button>}>
          The address may have been typed incorrectly, or the page may have moved.
        </PageIntro>
      </div>
    </Page>
  )
}
